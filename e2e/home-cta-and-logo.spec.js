/**
 * Verifies the Home CTA buttons ("About Me" and "My Experience") and the
 * header "SA" logo link navigate to their expected routes.
 */
import { test, expect } from '@playwright/test';
import { trackPageErrors } from './helpers/site.js';

test.describe('Home CTA and header logo', () => {
  trackPageErrors();

  test('supports home CTA and header logo links', async ({ page }) => {
    await page.goto('./');

    await page
      .locator('main')
      .getByRole('link', { name: /About Me/i })
      .click();
    await expect(page).toHaveURL(/\/aboutme\/#\/about$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'About Me' })
    ).toBeVisible();

    await page.locator('header').getByRole('link', { name: 'SA' }).click();
    await expect(page).toHaveURL(/\/aboutme\/(#\/)?$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Stefano Auciello/i })
    ).toBeVisible();

    await page
      .locator('main')
      .getByRole('link', { name: /My Experience/i })
      .click();
    await expect(page).toHaveURL(/\/aboutme\/#\/experience$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Experience' })
    ).toBeVisible();
  });
});
