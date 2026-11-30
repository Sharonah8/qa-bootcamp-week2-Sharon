
import { test, expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

test('Flakiness drill - waits for saved message', async ({ page }) => {
  const filePath = path.join(__dirname, 'index.html');
  const fileUrl = pathToFileURL(filePath).href;

  await page.goto(fileUrl);

  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.locator('#status')).toHaveText('Saved');
});
