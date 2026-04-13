import { test, expect } from '@playwright/test'; 
 
test('Verify Debugging Challenge', async ({ page }) => { 
 
  await page.goto('https://practicetestautomation.com/practice-test-login/'); 
  await page.fill('#username', 'student'); 
  await page.fill('#password', 'Password123'); 
  await page.click('#submit'); 
  await page.waitForURL("**/logged-in-successfully/");
  const successMessage = page.getByRole('heading', { name: 'Logged In Successfully' });
  await expect(successMessage).toBeVisible(); 
}); 
