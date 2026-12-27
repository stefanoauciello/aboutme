/**
 * Verifies the theme toggle button (dark/light mode) on both desktop and
 * mobile viewports: checks that the background color actually changes between
 * modes and that the selected preference stored in localStorage persists
 * across reloads.
 */
import { test, expect } from '@playwright/test';
import {
  trackPageErrors,
  toggleTheme,
  getSettledBackgroundColor,
} from './helpers/site.js';

test.describe('Theme toggle', () => {
  trackPageErrors();

  test('toggles and persists light and dark theme', async ({
    page,
    isMobile,
  }) => {
    await page.goto('./');

    const html = page.locator('html');
    const body = page.locator('body');

    await expect(html).toHaveClass(/\bdark\b/);
    const darkBg = await getSettledBackgroundColor(page);

    await toggleTheme(page, isMobile);
    await expect(html).not.toHaveClass(/\bdark\b/);
    const lightBg = await getSettledBackgroundColor(page);
    expect(lightBg).not.toBe(darkBg);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
      'light'
    );

    await page.reload();
    await expect(html).not.toHaveClass(/\bdark\b/);
    await expect(body).toHaveCSS('background-color', lightBg);

    await toggleTheme(page, isMobile);
    await expect(html).toHaveClass(/\bdark\b/);
    await expect(body).toHaveCSS('background-color', darkBg);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe(
      'dark'
    );
  });
});
