import { expect, test } from '@playwright/test';
import { account, loginPage } from './login-page';

test('signs in for real, stays signed in after a reload, and logs out on the server', async ({
  page,
  context,
}) => {
  const login = loginPage(page);
  const user = account();
  await login.open();
  await login.logIn(user);
  await expect(login.heading).toHaveText('You are logged in');
  await expect(page.getByText(user.email)).toBeVisible();

  const cookies = await context.cookies();
  const session = cookies.find((cookie) => cookie.name.endsWith('session_token'));
  expect(session?.httpOnly).toBe(true);
  const stored = await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]));
  expect(stored).not.toContain(user.password);
  expect(stored).not.toContain(user.email);
  expect(stored).not.toContain(decodeURIComponent(session!.value).split('.')[0]);
  expect(page.url()).not.toContain('password');

  await page.reload();
  await expect(login.heading).toHaveText('You are logged in');

  await page.getByRole('button', { name: 'Log out' }).click();
  await expect(login.heading).toHaveText('Log in to TaskMagix');

  // The old cookie is dead on the server too, not only removed from this browser.
  await context.addCookies([session!]);
  await page.reload();
  await expect(login.heading).toHaveText('Log in to TaskMagix');
});
