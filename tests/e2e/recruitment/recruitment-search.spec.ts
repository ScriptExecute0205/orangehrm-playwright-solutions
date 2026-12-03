import { test, expect } from '../../../src/fixtures/base.fixture';

test('REC-01 - Verify Recruitment candidate search', async ({ page }) => {

  await page.getByRole('link', { name: 'Recruitment' }).click();
  
  const candidateName = page.locator('.oxd-form-row')
    .first()
    .locator('input')
    .first();

  await candidateName.fill('Peter');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page.locator('.oxd-table-body'))
    .toContainText('Peter');
});