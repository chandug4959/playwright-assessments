import { test } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { InventoryPage } from '../pages/inventoryPage';
import { CartPage } from '../pages/cartPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { testData } from '../utils/testData';

test('Add Item to Cart & Verify Checkout (POM)', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const inventoryPage = new InventoryPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.goto();
  await loginPage.login(testData.username, testData.password);
  await inventoryPage.addFirstTwoProducts();
  await inventoryPage.verifyCartCount('2');
  await inventoryPage.removeOneProduct();
  await inventoryPage.verifyCartCount('1');
  await inventoryPage.goToCart();
  await cartPage.proceedToCheckout();
  await checkoutPage.fillDetails(
    testData.firstName,
    testData.lastName,
    testData.zip
  );
  await checkoutPage.finishCheckout();
  await checkoutPage.verifyOrderConfirmation();
});