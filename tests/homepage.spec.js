// @ts-check
const { test, expect } = require('@playwright/test');

const PHONE = '(555) 010-0123';
const SERVICES = [
  'Septic Repair',
  'New Septic Systems',
  'Drain Fields',
  'Aerobic Systems',
  'Pumps & Lift Stations',
  'Risers & Lids',
];

test.describe('CS Septic homepage', () => {
  test('hero answers "what + how to call" immediately', async ({ page }) => {
    await page.goto('/');

    // Demo deployment must stay out of search engines
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, nofollow');

    // Logo and headline identify the business
    await expect(page.locator('.header__logo img')).toBeVisible();
    await expect(page.locator('h1')).toContainText(/septic/i);

    // Phone is visible in the top bar, header button, and hero CTA
    await expect(page.locator('.topbar__phone')).toContainText(PHONE);
    await expect(page.locator('.header__call')).toContainText(PHONE);
    await expect(page.locator('.hero__cta .btn--primary')).toContainText(PHONE);

    // All phone links dial the fake number
    const telLinks = page.locator('a[href="tel:+15550100123"]');
    expect(await telLinks.count()).toBeGreaterThanOrEqual(5);
  });

  test('Google review badge shows logo, 5 stars and review count', async ({ page }) => {
    await page.goto('/');
    const badge = page.locator('.hero .gbadge');
    await expect(badge).toBeVisible();
    await expect(badge.locator('.gbadge__g')).toBeVisible(); // Google "G" logo
    await expect(badge.locator('.gbadge__stars')).toHaveText('★★★★★');
    await expect(badge).toContainText('5.0');
    await expect(badge).toContainText('120+ Google reviews');
  });

  test('all six required services are listed as cards', async ({ page }) => {
    await page.goto('/');
    for (const name of SERVICES) {
      await expect(
        page.locator('.card h3', { hasText: name })
      ).toBeVisible();
    }
    expect(await page.locator('.card').count()).toBe(6);
  });

  test('trust signals are present', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero__chips').first()).toContainText('Licensed & Insured');
    await expect(page.locator('.hero__chips').first()).toContainText('Locally Owned');
    await expect(page.locator('.hero__chips').first()).toContainText('Fast Response');
    await expect(page.locator('.trust')).toContainText('Licensed & Insured');
  });

  test('estimate form shows success state on submit', async ({ page }) => {
    await page.goto('/#estimate');
    await page.fill('input[name="name"]', 'Test Homeowner');
    await page.fill('input[name="phone"]', '(555) 555-0000');
    await page.fill('input[name="town"]', 'Summerville, 29483');
    await page.selectOption('select[name="service"]', 'Drain Fields');
    await page.fill('textarea[name="message"]', 'Wet spot in the yard near the tank.');

    await expect(page.locator('#formSuccess')).toBeHidden();
    await page.click('.form__submit');
    await expect(page.locator('#formSuccess')).toBeVisible();
    await expect(page.locator('#formSuccess')).toContainText("we'll call you back");
  });

  test('FAQ accordion opens and closes', async ({ page }) => {
    await page.goto('/#faq');
    const first = page.locator('.faq__item').first();
    const answer = first.locator('p');
    await expect(answer).toBeHidden();
    await first.locator('summary').click();
    await expect(answer).toBeVisible();
    await first.locator('summary').click();
    await expect(answer).toBeHidden();
  });

  test('mobile: hamburger nav works', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    // Hamburger opens the menu, which includes a call link
    const nav = page.locator('#nav');
    await expect(nav).toBeHidden();
    await page.click('#navToggle');
    await expect(nav).toBeVisible();
    await expect(nav.locator('.nav__call')).toContainText(PHONE);

    // Tapping a link closes the menu
    await nav.locator('a[href="#services"]').click();
    await expect(nav).toBeHidden();
  });

  test('tablet: links collapse into hamburger, call button stays', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');

    // Inline links are collapsed; call button and hamburger are visible
    await expect(page.locator('#nav')).toBeHidden();
    await expect(page.locator('.header__call')).toBeVisible();
    await expect(page.locator('.header__call')).toContainText(PHONE);
    await expect(page.locator('#navToggle')).toBeVisible();

    // Hamburger menu opens
    await page.click('#navToggle');
    await expect(page.locator('#nav')).toBeVisible();
  });
});

// Screenshot capture for the verification report (writes into SHOT_DIR)
const SHOT_DIR = process.env.SHOT_DIR;
(SHOT_DIR ? test.describe : test.describe.skip)('screenshots', () => {
  test.beforeEach(async ({ page }) => {
    // keep scroll-reveal animations out of the captures
    await page.emulateMedia({ reducedMotion: 'reduce' });
  });

  test('capture desktop views', async ({ page }) => {
    await page.setViewportSize({ width: 1380, height: 900 });
    await page.goto('/');
    await page.waitForTimeout(800); // fonts/images settle
    await page.screenshot({ path: `${SHOT_DIR}/desktop-hero.png` });
    // keep the sticky header out of section captures
    await page.addStyleTag({ content: '.header{position:static!important}' });
    await page.locator('#services').scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
    await page.locator('.services').screenshot({ path: `${SHOT_DIR}/desktop-services.png` });
    await page.locator('.reviews').screenshot({ path: `${SHOT_DIR}/desktop-reviews.png` });
    await page.locator('.estimate').screenshot({ path: `${SHOT_DIR}/desktop-estimate.png` });
  });

  test('capture form success state', async ({ page }) => {
    await page.setViewportSize({ width: 1380, height: 900 });
    await page.goto('/#estimate');
    await page.fill('input[name="name"]', 'Test Homeowner');
    await page.fill('input[name="phone"]', '(555) 555-0000');
    await page.click('.form__submit');
    await expect(page.locator('#formSuccess')).toBeVisible();
    await page.waitForTimeout(300);
    await page.locator('.estimate').screenshot({ path: `${SHOT_DIR}/desktop-form-success.png` });
  });

  test('capture mobile views', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');
    await page.waitForTimeout(800);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-hero.png` });
    await page.click('#navToggle');
    await page.waitForTimeout(300);
    await page.screenshot({ path: `${SHOT_DIR}/mobile-nav.png` });
  });
});
