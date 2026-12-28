import { readFileSync } from 'node:fs';
import type { Page } from '@playwright/test';

/** A real TaskMagix account: from the environment, else from the git-ignored demo file. */
export function account(): { email: string; password: string } {
  const { E2E_EMAIL, E2E_PASSWORD } = process.env;
  if (E2E_EMAIL && E2E_PASSWORD) return { email: E2E_EMAIL, password: E2E_PASSWORD };
  try {
    return JSON.parse(readFileSync('demo-accounts.local.json', 'utf8')).dev1;
  } catch {
    throw new Error('Set E2E_EMAIL and E2E_PASSWORD to a TaskMagix account (see README.md).');
  }
}

export const SIGN_IN_URL = '**/v1/auth/sign-in/email';

export function loginPage(page: Page) {
  const email = page.getByLabel('Email');
  const password = page.getByLabel('Password', { exact: true });
  const submit = page.locator('button[type=submit]');
  return {
    email,
    password,
    submit,
    alert: page.locator('form [role=alert]'),
    heading: page.getByRole('heading', { level: 1 }),
    async open() {
      await page.goto('/');
      await email.waitFor();
    },
    async logIn(values: { email: string; password: string }) {
      await email.fill(values.email);
      await password.fill(values.password);
      await submit.click();
    },
  };
}
