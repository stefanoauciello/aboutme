/**
 * Verifies URL alias redirects (#/certifications and #/skills), rendering and
 * scrolling of the 404 page for unknown routes, and the "Back to Home" button.
 */
import { test, expect } from '@playwright/test';
import { trackPageErrors, scrollThroughPage } from './helpers/site.js';

test.describe('Redirects and 404 page', () => {
  trackPageErrors();

  test('handles alias redirects and 404 page', async ({ page }) => {
    await page.goto('./#/certifications');
    await expect(page).toHaveURL(/\/aboutme\/#\/certification$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Certifications' })
    ).toBeVisible();

    await page.goto('./#/skills');
    await expect(page).toHaveURL(/\/aboutme\/#\/skill$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Skills' })
    ).toBeVisible();

    await page.goto('./#/this-page-does-not-exist');
    await expect(
      page.getByRole('heading', { level: 1, name: '404 - Page Not Found' })
    ).toBeVisible();
    await scrollThroughPage(page);

    await page.getByRole('link', { name: /Back to Home/i }).click();
    await expect(page).toHaveURL(/\/aboutme\/(#\/)?$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Stefano Auciello/i })
    ).toBeVisible();
  });
});
