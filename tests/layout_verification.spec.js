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

  expect(errors).toEqual([]);
});

test('narrow layout fits and connects the introduction to projects and contact', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto(url);
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeInViewport();
  await page.getByRole('link', { name: 'Get in touch' }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByRole('link', { name: /@gmail\.com/ })).toHaveAttribute('href', 'mailto:saiidelamri1@gmail.com');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
