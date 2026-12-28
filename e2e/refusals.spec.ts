import { expect, test } from '@playwright/test';
import { account, loginPage, SIGN_IN_URL } from './login-page';

test('a wrong password and an unknown email get the same answer from the real server', async ({
  page,
}) => {
  const login = loginPage(page);
  await login.open();
  for (const email of [account().email, 'nobody@simple-login-demo.example.com']) {
    await login.logIn({ email, password: 'not-the-password' });
    await expect(login.alert).toHaveText('Email or password is not correct.');
    await expect(login.password).toHaveValue('');
    await expect(login.password).toBeFocused();
    await expect(login.email).toHaveValue(email);
  }
});

test('a form with mistakes is never sent', async ({ page }) => {
  const login = loginPage(page);
  let sent = 0;
  await page.route(SIGN_IN_URL, (route) => {
    sent += 1;
    return route.abort();
  });
  await login.open();
  await login.submit.click();
  await expect(page.getByText('Enter your email address.')).toBeVisible();
  await expect(page.getByText('Enter your password.')).toBeVisible();
  await expect(login.email).toBeFocused();
  await expect(login.email).toHaveAttribute('aria-describedby', 'email-error');
  await login.logIn({ email: 'abc', password: 'x' });
  await expect(page.getByText('Enter a valid email address')).toBeVisible();
  expect(sent).toBe(0);
});

// Answers that cannot be asked from a healthy server are simulated here.
for (const [name, status, body, text] of [
  ['too many tries', 429, { message: 'raw server text' }, 'Too many tries'],
  ['an unconfirmed email', 403, { code: 'EMAIL_NOT_VERIFIED' }, 'Confirm your email address'],
  ['an account that is off', 403, { code: 'account_off' }, 'turned off'],
  ['a broken server', 500, { message: 'raw server text' }, 'cannot be reached'],
] as const) {
  test(`simulated: ${name}`, async ({ page }) => {
    const login = loginPage(page);
    await page.route(SIGN_IN_URL, (route) => route.fulfill({ status, json: body }));
    await login.open();
    await login.logIn({ email: 'a@b.com', password: 'x' });
    await expect(login.alert).toContainText(text);
    await expect(login.alert).not.toContainText('raw server text');
  });
}

test('simulated: the server is down', async ({ page }) => {
  const login = loginPage(page);
  await page.route('**/v1/**', (route) => route.abort());
  await login.open();
  await login.logIn({ email: 'a@b.com', password: 'x' });
  await expect(login.alert).toContainText('cannot be reached');
});

test('simulated: 2-step login is not shown as logged in', async ({ page }) => {
  const login = loginPage(page);
  await page.route(SIGN_IN_URL, (route) => route.fulfill({ json: { twoFactorRedirect: true } }));
  await login.open();
  await login.logIn({ email: 'a@b.com', password: 'x' });
  await expect(login.heading).toHaveText('One more step');
  await page.getByRole('button', { name: 'Use another account' }).click();
  await expect(login.heading).toHaveText('Log in to TaskMagix');
});

test('simulated: a slow answer shows the loading state and sends one request', async ({ page }) => {
  const login = loginPage(page);
  let sent = 0;
  await page.route(SIGN_IN_URL, async (route) => {
    sent += 1;
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.fulfill({ status: 401, json: {} });
  });
  await login.open();
  await login.logIn({ email: 'a@b.com', password: 'x' });
  await expect(login.submit).toHaveText('Logging in…');
  await expect(login.submit).toHaveAttribute('aria-busy', 'true');
  await login.submit.click({ force: true });
  await login.password.press('Enter');
  await expect(login.alert).toBeVisible();
  expect(sent).toBe(1);
});
