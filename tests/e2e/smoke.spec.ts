import { expect, test } from '@playwright/test';

test('Phase 1 landing page renders and displays live API/DB readiness', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Indian Railway Simulator' })).toBeVisible();

  await expect(page.getByRole('heading', { name: 'Backend Health & Readiness' })).toBeVisible();

  await expect(page.getByText('API Liveness')).toBeVisible();
  await expect(page.getByText('OK', { exact: true })).toBeVisible({ timeout: 10000 });
  await expect(page.getByText('UP', { exact: true })).toBeVisible({ timeout: 10000 });
});
