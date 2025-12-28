import { test, expect } from '@playwright/test';

const searchData = [
  'Playwright',
  'Selenium',
  'Cypress',
  'Appium',
  'Test Automation'
];

// test.describe('Search flow with different inputs', () => {
  for (const keyword of searchData) {
    test(`Search for: ${keyword}`, async ({ page }) => {
      await page.goto('https://example.com');

      await page.locator('#search').fill(keyword);
      await page.locator('#search').press('Enter');

      await expect.soft(page.locator('.results')).toBeVisible();
      await expect.soft(page.locator('.results')).toContainText(keyword);
    });
  }
// })
;

searchData.forEach((item) => {
    test(`Search for: ${item}`, async ({ page }) => {
      await page.goto('https://example.com');

      await page.locator('#search').fill(item);
      await page.locator('#search').press('Enter');

      await expect.soft(page.locator('.results')).toBeVisible();
      await expect.soft(page.locator('.results')).toContainText(item);
    });
})

const credentials = [
  ['user1@test.com', 'Password123'],
  ['user2@test.com', 'Password123'],
  ['admin@test.com', 'Admin@123'],
  ['locked@test.com', 'Password123'],
  ['invalid@test.com', 'WrongPass']
];

credentials.forEach(([email, password]) => {
  test(`Login: ${email}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('#loginBtn');
  });
});


for (const [email, password] of credentials) {
  test(`Login: ${email}`, async ({ page }) => {
    await page.goto('/login');
    await page.fill('#email', email);
    await page.fill('#password', password);
    await page.click('#loginBtn');
  });
}