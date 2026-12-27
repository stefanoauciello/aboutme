/**
 * Shared helpers for Playwright E2E tests:
 * - tracks console errors and uncaught page exceptions
 * - navigates via desktop navbar or mobile drawer depending on viewport
 * - toggles dark/light theme on both desktop and mobile viewports
 * - smoothly scrolls through each page verifying the footer and Scroll to top button
 * - verifies navigation and content across all main site screens
 */
import { test, expect } from '@playwright/test';

export function trackPageErrors() {
  let consoleErrors;
  let pageErrors;

  test.beforeEach(({ page }) => {
    consoleErrors = [];
    pageErrors = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });
  });

  test.afterEach(() => {
    expect(pageErrors, 'Uncaught page errors').toEqual([]);
    expect(consoleErrors, 'Console errors').toEqual([]);
  });
}

export async function pauseIfLocal(page, ms = 700) {
  if (!process.env.CI) {
    await page.waitForTimeout(ms);
  }
}

export async function navigateTo(page, label, isMobile) {
  if (isMobile) {
    const openButton = page.getByRole('button', { name: 'Open navigation' });
    await openButton.click();
    const drawer = page.locator('#mobile-navigation');
    await expect(drawer).toBeVisible();
    await drawer
      .getByRole('link', { name: new RegExp(`^${label}\\b`) })
      .click();
    await expect(drawer).toBeHidden();
    return;
  }

  await page
    .locator('header nav')
    .getByRole('link', { name: label, exact: true })
    .click();
}

export async function getSettledBackgroundColor(page) {
  return page.evaluate(async () => {
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const animations = document.body.getAnimations({ subtree: false });
    if (animations.length > 0) {
      await Promise.allSettled(animations.map((a) => a.finished));
    }
    return getComputedStyle(document.body).backgroundColor;
  });
}

export async function toggleTheme(page, isMobile) {
  if (isMobile) {
    const openButton = page.getByRole('button', { name: 'Open navigation' });
    await openButton.click();
    const drawer = page.locator('#mobile-navigation');
    await expect(drawer).toBeVisible();
    await drawer.getByRole('button', { name: 'Toggle visual theme' }).click();
    await drawer.getByRole('button', { name: 'Close navigation' }).click();
    await expect(drawer).toBeHidden();
    return;
  }

  await page.getByRole('button', { name: 'Toggle visual theme' }).click();
}

export async function scrollThroughPage(page) {
  const maxScroll = await page.evaluate(() =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
  );

  if (maxScroll > 0) {
    if (process.env.CI) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: 'instant' }),
        maxScroll
      );
    } else {
      const steps = Math.max(1, Math.ceil(maxScroll / 600));
      for (let i = 1; i <= steps; i += 1) {
        const target = Math.min(maxScroll, Math.round((maxScroll * i) / steps));
        await page.evaluate((y) => window.scrollTo(0, y), target);
        await pauseIfLocal(page, 600);
      }
    }
  }

  await expect(page.getByRole('contentinfo')).toBeInViewport();

  if (maxScroll > 320) {
    const scrollTopButton = page.getByRole('button', {
      name: 'Scroll to top',
    });
    await expect(scrollTopButton).toBeVisible();
    await scrollTopButton.click();
    await page.waitForFunction(() => window.scrollY < 10);
  }
}

export async function verifyAllScreens(page, expectedDark, isMobile) {
  const html = page.locator('html');
  const assertTheme = async () => {
    if (expectedDark) {
      await expect(html).toHaveClass(/\bdark\b/);
    } else {
      await expect(html).not.toHaveClass(/\bdark\b/);
    }
  };

  // Home
  await assertTheme();
  await expect(page).toHaveTitle('Stefano Auciello - Senior Software Engineer');
  await expect(
    page.getByRole('heading', { level: 1, name: /Stefano Auciello/i })
  ).toBeVisible();
  await expect(
    page.getByText('Senior Software Engineer & AI Enthusiast')
  ).toBeVisible();
  await expect(page.getByRole('contentinfo')).toContainText(
    'Stefano Auciello. All rights reserved.'
  );

  const profileImg = page.getByRole('img', { name: 'Stefano Auciello' });
  await expect(profileImg).toBeVisible();
  await expect
    .poll(() =>
      profileImg.evaluate((img) => img.complete && img.naturalWidth > 0)
    )
    .toBe(true);

  for (const pillar of [
    'Backend Systems',
    'Cloud Architecture',
    'Data Pipelines',
  ]) {
    await expect(
      page.getByRole('heading', { level: 2, name: pillar })
    ).toBeVisible();
  }

  const githubLink = page.getByRole('link', { name: 'GitHub', exact: true });
  await expect(githubLink).toHaveAttribute(
    'href',
    'https://github.com/stefanoauciello'
  );
  await expect(githubLink).toHaveAttribute('target', '_blank');
  await expect(githubLink).toHaveAttribute('rel', 'noopener noreferrer');

  const homeLinkedinLink = page.getByRole('link', {
    name: 'LinkedIn',
    exact: true,
  });
  await expect(homeLinkedinLink).toHaveAttribute(
    'href',
    'https://linkedin.com/in/stefano-auciello'
  );
  await expect(homeLinkedinLink).toHaveAttribute('target', '_blank');
  await expect(homeLinkedinLink).toHaveAttribute('rel', 'noopener noreferrer');

  await scrollThroughPage(page);

  // About
  await navigateTo(page, 'About', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/#\/about$/);
  await expect(page).toHaveTitle('About | Stefano Auciello');
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: 'About Me' })
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'My Focus Areas' })
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Values & Pillars' })
  ).toBeVisible();
  await expect(
    page.getByRole('heading', { name: 'Technical Toolbox' })
  ).toBeVisible();
  await scrollThroughPage(page);

  // Experience
  await navigateTo(page, 'Experience', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/#\/experience$/);
  await expect(page).toHaveTitle('Experience | Stefano Auciello');
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Experience' })
  ).toBeVisible();
  for (const company of [
    'Generali',
    'Vodafone',
    'Bandyer/Kaleyra',
    'Dechit',
    'ThinkOpen',
    'Spindox',
  ]) {
    await expect(
      page.getByRole('heading', { level: 3, name: company })
    ).toBeVisible();
  }
  await scrollThroughPage(page);

  // Certification
  await navigateTo(page, 'Certification', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/#\/certification$/);
  await expect(page).toHaveTitle('Certifications | Stefano Auciello');
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Certifications' })
  ).toBeVisible();
  await expect(page.locator('main ul > li')).toHaveCount(7);
  await expect(
    page.getByRole('heading', {
      level: 3,
      name: 'AWS Certified Developer – Associate',
    })
  ).toBeVisible();
  await scrollThroughPage(page);

  // Skills
  await navigateTo(page, 'Skills', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/#\/skill$/);
  await expect(page).toHaveTitle('Skills | Stefano Auciello');
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Skills' })
  ).toBeVisible();
  await expect(page.locator('main ul > li')).toHaveCount(10);
  await expect(
    page.getByRole('heading', {
      level: 3,
      name: 'AI-Assisted Development',
    })
  ).toBeVisible();
  await scrollThroughPage(page);

  // Contact
  await navigateTo(page, 'Contact', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/#\/contact$/);
  await expect(page).toHaveTitle('Contact | Stefano Auciello');
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: 'Contact' })
  ).toBeVisible();
  await expect(
    page.locator('a[href="mailto:auciellostefano1@gmail.com"]')
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Copy email address to clipboard' })
  ).toBeVisible();
  const mapsLink = page.locator(
    'a[href="https://www.google.com/maps/search/?api=1&query=Peschiera+Borromeo+MI+Italy"]'
  );
  await expect(mapsLink).toBeVisible();
  await expect(mapsLink).toHaveAttribute('target', '_blank');
  await expect(mapsLink).toHaveAttribute('rel', 'noopener noreferrer');
  const contactLinkedinLink = page.locator(
    'a[href="https://www.linkedin.com/in/stefano-auciello"]'
  );
  await expect(contactLinkedinLink).toBeVisible();
  await expect(contactLinkedinLink).toHaveAttribute('target', '_blank');
  await expect(contactLinkedinLink).toHaveAttribute(
    'rel',
    'noopener noreferrer'
  );
  await scrollThroughPage(page);

  // Back to Home
  await navigateTo(page, 'Home', isMobile);
  await expect(page).toHaveURL(/\/aboutme\/(#\/)?$/);
  await assertTheme();
  await expect(
    page.getByRole('heading', { level: 1, name: /Stefano Auciello/i })
  ).toBeVisible();
}
