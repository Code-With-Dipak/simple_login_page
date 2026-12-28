import { expect, test } from '@playwright/test';
import { loginPage } from './login-page';

for (const [width, height, colorScheme] of [
  [1440, 900, 'light'],
  [768, 1024, 'dark'],
  [390, 844, 'light'],
  [320, 640, 'dark'],
] as const) {
  test(`fits at ${width} px (${colorScheme})`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ colorScheme });
    const login = loginPage(page);
    await login.open();
    // With every message showing, the page is at its tallest and widest.
    await login.submit.click();
    await expect(page.getByText('Enter your password.')).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBe(0);
    await expect(page.getByRole('complementary')).toBeVisible({ visible: width >= 1024 });
    for (const control of [login.email, login.password, login.submit]) {
      const box = (await control.boundingBox())!;
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    }
    // Email, password, button: one under the other, with the same left edge and width.
    const [email, password, submit] = await Promise.all(
      [login.email, login.password, login.submit].map(async (control) => (await control.boundingBox())!),
    );
    expect(password.y).toBeGreaterThan(email.y + email.height);
    expect(submit.y).toBeGreaterThan(password.y + password.height);
    for (const box of [password, submit]) {
      expect(box.x).toBeCloseTo(email.x, 0);
      expect(box.width).toBeCloseTo(email.width, 0);
    }
    await page.screenshot({ path: `test-results/screens/login-${width}.png`, fullPage: true });
  });
}

test('the whole form works with the keyboard only', async ({ page }) => {
  const login = loginPage(page);
  await login.open();
  await page.keyboard.press('Tab');
  await expect(login.email).toBeFocused();
  await page.keyboard.type('a@b.com');
  await page.keyboard.press('Tab');
  await expect(login.password).toBeFocused();
  await page.keyboard.type('secret');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('button', { name: 'Show password' })).toBeFocused();
  await page.keyboard.press('Space');
  await expect(login.password).toHaveAttribute('type', 'text');
  await page.keyboard.press('Tab');
  await expect(login.submit).toBeFocused();
  const outline = await login.submit.evaluate((element) => getComputedStyle(element).outlineStyle);
  expect(outline).toBe('solid');
});
