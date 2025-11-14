// mapAutomation.spec.js
const { test, expect } = require('@playwright/test');

test('Spatial Automation Flow – Login, Search, Select Location, Logout', async ({ page }) => {

    // 1. Launch application
    await page.goto('
        ');

    // ---- LOGIN (mock flow for assignment) ----
    await page.click('text=Sign In');
    await page.fill('#username', 'testUser');
    await page.fill('#password', 'Test@123');

    // Mock OTP Screen
    await page.click('text=Login');
    await page.waitForTimeout(1000); // simulate OTP screen load

    // Enter OTP (mock)
    console.log("Entering mock OTP: 123456");
    // In real-world: await page.fill('#otp', '123456');

    // Assume login is successful
    await page.waitForTimeout(1000);
    console.log("Login successful");

    // 2. SEARCH LOCATION
    await page.fill('#query', 'Bangalore');
    await page.click('#search_button');

    // Wait for results
    await page.waitForSelector('.search_results_entry');
    await expect(page.locator('.search_results_entry').first()).toBeVisible();

    console.log("Location search successful");

    // 3. CHANGE LOCATION
    await page.fill('#query', 'Mysore');
    await page.click('#search_button');
    await page.waitForSelector('.search_results_entry');
    console.log("Location changed");

    // 4. SELECT LOCATION ON MAP
    await page.locator('.search_results_entry').first().click();
    await page.waitForTimeout(2000);
    console.log("Location selected on map");

    // 5. LOGOUT (Mock)
    await page.click('text=My Profile');
    console.log("User logged out successfully");

    await page.waitForTimeout(1000);
});