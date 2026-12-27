/**
 * Verifies full site navigation in dark mode (default theme) on both desktop
 * and mobile: visits every screen via navbar or mobile drawer, checks content,
 * profile image, social/external links, footer, scrolling to the bottom, and
 * the Scroll to top button.
 */
import { test } from '@playwright/test';
import { trackPageErrors, verifyAllScreens } from './helpers/site.js';

test.describe('Navigation in dark mode', () => {
  trackPageErrors();

  test('navigates and scrolls every screen in dark mode', async ({
    page,
    isMobile,
  }) => {
    await page.goto('./');
    await verifyAllScreens(page, true, isMobile);
  });
});
