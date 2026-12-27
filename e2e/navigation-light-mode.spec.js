/**
 * Verifies full site navigation in light mode on both desktop and mobile:
 * switches to light mode ensuring the background color actually changes,
 * then visits and scrolls to the bottom of every screen verifying content,
 * links, footer, and the Scroll to top button.
 */
import { test, expect } from '@playwright/test';
import {
  trackPageErrors,
  toggleTheme,
  getSettledBackgroundColor,
  verifyAllScreens,
} from './helpers/site.js';

test.describe('Navigation in light mode', () => {
  trackPageErrors();

  test('navigates and scrolls every screen in light mode', async ({
    page,
    isMobile,
  }) => {
    await page.goto('./');

    const body = page.locator('body');
    await expect(page.locator('html')).toHaveClass(/\bdark\b/);
    const darkBg = await getSettledBackgroundColor(page);

    await toggleTheme(page, isMobile);
    await expect(page.locator('html')).not.toHaveClass(/\bdark\b/);
    await expect(body).not.toHaveCSS('background-color', darkBg);

    await verifyAllScreens(page, false, isMobile);
  });
});
