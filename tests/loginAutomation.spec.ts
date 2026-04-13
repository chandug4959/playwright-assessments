import { test, expect } from '@playwright/test'; 
 
test('Verify Login Automation', async ({ page }) => { 
 
  await page.goto('https://practicetestautomation.com/practice-test-login/'); 
  await page.getByRole('textbox', { name: 'username' }).fill('student'); 
  await page.getByRole('textbox', { name: 'password' }).fill('Password123'); 
  await page.getByRole('button', { name: 'Submit' }).click(); 
  await page.waitForURL("**/logged-in-successfully/");
  const successMessage = page.getByRole('heading', { name: 'Logged In Successfully' });
  await expect(successMessage).toHaveText('Logged In Successfully');
  const logoutButton = page.getByRole('link', { name: 'Log out' });
  await expect(logoutButton).toBeVisible(); 
}); 

