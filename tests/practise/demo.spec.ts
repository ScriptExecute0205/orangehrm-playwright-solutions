import { test, expect } from '@playwright/test';

test('My first Git practice test', async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/');

    await expect(page).toHaveURL(/orangehrmlive/);
});