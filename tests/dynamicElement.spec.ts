import { test, expect } from '@playwright/test'
 
test('Verify Handle Dynamic Element / Wait ', async ({ page }) => { 
await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');
await page.locator('#start button').click()
const loader = page.locator('#loading')
await expect(loader).toBeVisible()
await loader.waitFor({ state: 'hidden', timeout: 10000 });
await expect(page.locator('#finish')).toBeVisible()
}); 