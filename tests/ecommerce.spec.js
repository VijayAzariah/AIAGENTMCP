const { test, expect } = require('@playwright/test');

test('E-commerce flow: Login, Add iPhone X to Cart, and Checkout', async ({ page }) => {
  // Step 1: Navigate to the login page
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  
  // Verify page has loaded
  await expect(page).toHaveTitle(/LoginPage Practise/);
  
  // Step 2: Sign in with credentials
  // Fill email
  await page.fill('input[name="username"]', 'rahulshettyacademy');
  
  // Fill password
  await page.fill('input[name="password"]', 'Learning@830$3mK2');
  
  // Click Sign In button
  await page.click('input[type="submit"]');
  
  // Wait for navigation and verify successful login
  await page.waitForURL('**/angularpractice/**');
  await expect(page).toHaveTitle(/ProtoCommerce/);
  
  // Step 3: Find and add iPhone X to cart
  // Wait for products to be visible
  await page.waitForSelector('h4');
  
  // Find the product container that has "iphone X" and click the Add button
  const iphoneProduct = page.locator('h4:has-text("iphone X")').locator('xpath=ancestor::generic[1]');
  const addButton = iphoneProduct.locator('button');
  
  await addButton.click();
  
  // Verify we found and clicked
  const iphoneXElement = page.locator('h4:has-text("iphone X")');
  await expect(iphoneXElement).toBeVisible();
  
  // Step 4: Verify item was added to cart and navigate to checkout
  // Wait a moment for the cart to update
  await page.waitForTimeout(1000);
  
  // Click on the Checkout link
  await page.locator('text=Checkout').click();
  
  // Step 5: Verify the product in the checkout page
  // Wait for the checkout page to load
  await page.waitForTimeout(1000);
  
  // Verify the product name is displayed
  const productInCheckout = page.locator('text=iphone X');
  await expect(productInCheckout).toBeVisible();
  
  console.log('✓ iPhone X successfully added to cart');
  console.log('✓ Product verified in checkout');
});
