import { expect, test } from '@playwright/test';

const pages = [
  { path: '/', heading: 'Your research vision.', images: ['microscopy-texture.jpg', 'coating-texture.jpg'], cards: 2 },
  { path: '/microscopy', heading: 'A closer look.', images: ['semplor.jpg', 'magus.jpg', 'technorg-linda.jpg', 'denssolutions.jpg'], cards: 4 },
  { path: '/thin-film-coating', heading: 'The right film.', images: ['ald.png', 'sputter.png', 'plasma-ald.jpg', 'mechanical-testing.jpg'], cards: 4 },
];

for (const entry of pages) {
  test(`${entry.path} renders the intended images and survives a direct reload`, async ({ page }, testInfo) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width: 1536, height: 1200 });
    await page.goto(entry.path);
    await page.reload();
    await expect(page.locator('h1')).toContainText(entry.heading);
    await expect(page.locator('article')).toHaveCount(entry.cards);
    await page.evaluate(() => document.fonts.ready);
    for (const name of ['logo-outer.svg', 'logo-inner.svg', ...entry.images]) {
      const img = page.locator(`img[src="/images/${name}"]`);
      await expect(img).toBeVisible();
      expect(await img.evaluate((element) => (element as HTMLImageElement).complete && (element as HTMLImageElement).naturalWidth > 0)).toBe(true);
    }
    const cards = await page.locator('article').evaluateAll((elements) => elements.map((element) => {
      const { width, height } = element.getBoundingClientRect(); return { width, height };
    }));
    for (const card of cards) { expect(card.width).toBe(720); expect(card.height).toBe(entry.path === '/' ? 318 : 246); }
    if (entry.path !== '/') await expect(page.locator('.product-card a')).toHaveCount(0);
    expect(errors).toEqual([]);
    await page.screenshot({ path: testInfo.outputPath('desktop.png'), fullPage: true });
  });

  test(`${entry.path} fits a narrow mobile viewport`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(entry.path);
    await expect(page.locator('h1')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('button', { name: 'Menu' })).toBeVisible();
    for (const card of await page.locator('article').all()) {
      expect(await card.evaluate((element) => element.scrollWidth <= element.clientWidth)).toBe(true);
    }
    await page.screenshot({ path: testInfo.outputPath('mobile.png'), fullPage: true });
  });
}

test('division navigation, active routes and browser back work', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Explore microscopy', exact: true }).click();
  await expect(page).toHaveURL('/microscopy');
  await expect(page.getByRole('link', { name: 'Microscopy', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.getByRole('link', { name: 'Coating', exact: true }).click();
  await expect(page).toHaveURL('/thin-film-coating');
  await page.goBack();
  await expect(page).toHaveURL('/microscopy');
  await page.getByRole('link', { name: 'Samar Instruments home' }).click();
  await page.getByRole('link', { name: 'Explore coating', exact: true }).click();
  await expect(page).toHaveURL('/thin-film-coating');
});

test('About links open a dedicated page and survive reload', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Get to know Samar' }).click();
  await expect(page).toHaveURL('/about');
  await expect(page.locator('h1')).toContainText('Expert instruments.');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await page.reload();
  await expect(page.getByRole('link', { name: 'About us', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.goto('/');
  await page.getByRole('link', { name: 'About us', exact: true }).click();
  await expect(page).toHaveURL('/about');
});

test('mobile menu opens, navigates and closes', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(page.getByRole('navigation')).toBeVisible();
  await page.getByRole('link', { name: 'Microscopy', exact: true }).click();
  await expect(page).toHaveURL('/microscopy');
  await expect(page.getByRole('navigation')).not.toBeVisible();
  await menu.click();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('unknown paths offer a working route home', async ({ page }) => {
  await page.goto('/missing');
  await expect(page.getByText('PAGE NOT FOUND')).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page).toHaveURL('/');
});

for (const width of [1536, 375]) {
  test(`contact page at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/contact');
    await expect(page.locator('h1')).toContainText('Contact us.');
    await expect(page.getByRole('dialog')).not.toBeVisible();
    await expect(page.getByRole('link', { name: 'info@samarinstruments.com' })).toHaveAttribute('href', 'mailto:info@samarinstruments.com');
    await expect(page.getByRole('form', { name: 'System enquiry' })).toBeVisible();
    await expect(page.getByLabel('First name')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Continue to email' })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath('contact.png'), fullPage: true });
  });
}

test('all contact entry points lead to the contact page', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Contact our team' }).click();
  await expect(page).toHaveURL('/contact');
  await expect(page.getByRole('link', { name: 'Contact', exact: true })).toHaveAttribute('aria-current', 'page');
  await page.goto('/microscopy');
  await page.getByRole('button', { name: 'Talk to Samar' }).click();
  await expect(page).toHaveURL('/contact');
  await page.reload();
  await expect(page.locator('h1')).toContainText('Contact us.');
});

for (const width of [1536, 375]) {
  test(`About layout at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 1000 });
    await page.goto('/about');
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await page.screenshot({ path: testInfo.outputPath('about.png'), fullPage: true });
    await page.getByRole('button', { name: 'Talk to Samar' }).click();
    await expect(page).toHaveURL('/contact');
  });
}
