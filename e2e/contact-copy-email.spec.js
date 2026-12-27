/**
 * Verifies the copy email button on the Contact page:
 * checks that clicking it shows the green confirmation checkmark and copies
 * the email address to the clipboard.
 */
import { test, expect } from '@playwright/test';
import { trackPageErrors } from './helpers/site.js';

test.describe('Contact copy email button', () => {
  trackPageErrors();

  test('copies email address to clipboard from Contact page', async ({
    page,
    context,
  }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto('./#/contact');

    const copyButton = page.getByRole('button', {
      name: 'Copy email address to clipboard',
    });
    await expect(copyButton).toBeVisible();
    await copyButton.click();

    await expect(copyButton.locator('svg.text-emerald-500')).toBeVisible();
    const clipboardText = await page.evaluate(() =>
      navigator.clipboard.readText()
    );
    expect(clipboardText).toBe('auciellostefano1@gmail.com');
  });
});
