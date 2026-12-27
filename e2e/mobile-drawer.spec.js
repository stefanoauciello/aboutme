/**
 * Verifies the mobile navigation drawer controls on the mobile project:
 * opening, internal theme toggle, close button, navigating to About
 * (with full scroll), and returning Home via the SA logo.
 */
import { test, expect } from '@playwright/test';
import { trackPageErrors, scrollThroughPage } from './helpers/site.js';

test.describe('Mobile navigation drawer', () => {
  trackPageErrors();

  test('navigates and exercises mobile drawer controls', async ({ page }) => {
    await page.goto('./');

    const openButton = page.getByRole('button', { name: 'Open navigation' });
    await expect(openButton).toHaveAttribute('aria-expanded', 'false');
    await openButton.click();

    const drawer = page.locator('#mobile-navigation');
    await expect(drawer).toBeVisible();

    const html = page.locator('html');
    const mobileThemeToggle = drawer.getByRole('button', {
      name: 'Toggle visual theme',
    });
    await expect(html).toHaveClass(/\bdark\b/);
    await mobileThemeToggle.click();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await mobileThemeToggle.click();
    await expect(html).toHaveClass(/\bdark\b/);

    await drawer.getByRole('button', { name: 'Close navigation' }).click();
    await expect(drawer).toBeHidden();
    await expect(openButton).toHaveAttribute('aria-expanded', 'false');

    await openButton.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: /^About\b/ }).click();
    await expect(page).toHaveURL(/\/aboutme\/#\/about$/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'About Me' })
    ).toBeVisible();
    await expect(drawer).toBeHidden();
    await scrollThroughPage(page);

    await openButton.click();
    await expect(drawer).toBeVisible();
    await drawer.getByRole('link', { name: 'SA', exact: true }).click();
    await expect(page).toHaveURL(/\/aboutme\/(#\/)?$/);
    await expect(
      page.getByRole('heading', { level: 1, name: /Stefano Auciello/i })
    ).toBeVisible();
    await expect(drawer).toBeHidden();
  });
});
