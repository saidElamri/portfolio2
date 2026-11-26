import { test, expect } from '@playwright/test';

const url = 'http://127.0.0.1:5173/portfolio2/';

test('desktop visitors can reach projects and explore their details with the keyboard', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(url);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Said\s*Elamri\./);
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.getByRole('link', { name: 'View projects' }).click();
  await expect(page).toHaveURL(/#work$/);
  await expect(page.locator('#work').getByRole('article')).toHaveCount(3);
  await expect(page.getByRole('heading', { name: 'BoviScan' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'AtlasFloodAI' })).toBeVisible();
  const project = page.locator('#work').getByRole('article').filter({ hasText: 'Hybrid-Analyzer' });
  const disclosure = project.locator('summary');
  await disclosure.focus();
  await page.keyboard.press('Enter');
  await expect(project.getByRole('heading', { name: 'Key decisions' })).toBeVisible();

  await page.getByRole('button', { name: 'Show more projects' }).click();
  await expect(page.locator('#work').getByRole('article')).toHaveCount(8);
  await expect(page.getByRole('heading', { name: 'Aoxi Rentals' })).toBeVisible();
  await page.getByRole('button', { name: 'Hide more projects' }).click();
  await expect(page.locator('#work').getByRole('article')).toHaveCount(3);

  await page.getByRole('button', { name: 'Pause motion' }).click();
  await expect(page.getByRole('button', { name: 'Play motion' })).toBeVisible();
  await page.getByRole('button', { name: 'Play motion' }).click();
  await expect(page.getByRole('button', { name: 'Pause motion' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('narrow layout fits and reduced motion draws a static hero', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  const canvas = page.locator('canvas');
  await expect.poll(() => canvas.evaluate((element) =>
    element.getContext('2d').getImageData(0, 0, element.width, element.height).data.some(Boolean),
  )).toBe(true);
  const firstFrame = await canvas.evaluate((element) => element.toDataURL());
  await expect(page.getByRole('button', { name: 'Pause motion' })).toHaveCount(0);
  await page.getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole('link', { name: /@gmail\.com/ })).toHaveAttribute('href', 'mailto:saiidelamri1@gmail.com');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  expect(await canvas.evaluate((element) => element.toDataURL())).toBe(firstFrame);
});
