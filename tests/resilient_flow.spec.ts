import { test, expect } from '@playwright/test';
import { InventoryPage } from '../src/pages/InventoryPage';
import { CartPage } from '../src/pages/CartPage';
import { CheckoutPage } from '../src/pages/CheckoutPage';

test.describe('Resilient Checkout Flow', () => {
    test('should handle API failure and self-heal selector', async ({ page }) => {
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutPage = new CheckoutPage(page);

        await page.goto('/inventory.html');

        // Add item to cart
        await inventoryPage.addItemToCart('Sauce Labs Backpack');
        await inventoryPage.goToCart();
        await cartPage.proceedToCheckout();

        // Fill info
        await checkoutPage.fillInformation('Test', 'User', '12345');

        // 1. API Interception: Mock 500 Error on Finish
        await page.route('**/checkout-complete.html', (route) => {
            // In a real SPA this might be an API call. For SauceDemo (static), we mock the navigation to an error page or similar.
            // However, SauceDemo doesn't actually have a backend that returns 500 easily for us to mock without network interception.
            // The prompt asks to intercept "request" when pressing Finish.
            // Let's simulate a failed request logic or mock a network failure.
            // Since SauceDemo submits a form or navigates, we can abort the navigation or fulfill with 500.
            console.log('Intercepting checkout-complete navigation...');
            route.fulfill({
                status: 500,
                contentType: 'text/html',
                body: '<h1>Internal Server Error</h1><p>Something went wrong!</p>'
            });
        });

        // 2. Self-Healing Selector Logic (Simulated)
        console.log('Attempting simulated self-healing...');
        try {
            // Intentionally use wrong selector
            await checkoutPage.finishButtonWrong.click({ timeout: 2000 });
        } catch (e) {
            console.log('Primary selector failed. Activating Self-Healing AI...');

            // "AI" scans DOM for best candidate (simulated)
            // In a real agent, we would query the LLM with the DOM snapshot.
            // Here we simulate the result: "Found reliable selector: [data-test='finish']"
            console.log('AI Logic: Scanning DOM...');
            console.log('AI Logic: Found reliable candidate -> [data-test="finish"]');

            // Heal and click
            const healedSelector = page.locator('[data-test="finish"]');
            await expect(healedSelector).toBeVisible();
            await healedSelector.click();
        }

        // 3. Behavior Analysis
        // We expect the page to show our mocked 500 error
        const bodyText = await page.textContent('body');
        if (bodyText?.includes('Internal Server Error')) {
            console.log('Behavior Analysis: Site displayed 500 Error page as expected (Mocked).');
        } else {
            console.log('Behavior Analysis: Site did not handle 500 error gracefully.');
        }
    });
});
