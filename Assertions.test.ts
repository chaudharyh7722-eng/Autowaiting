import{test, expect} from "@playwright/test";
test('Playwright aassertion', async({page})=>{
    await page.goto('https://demowebshop.tricentis.com');
    //Auto-Retrying Assertion (automatically retries until it passes or times out)
    await expect(page).toHaveURL('https://demowebshop.tricentis.com'); //wait for currect url

    //Auto-retrying wait for element to be visible and have the expected text
    await expect(page.locator('text=Welcome to our store')).toBeVisible();
    await expect(page.locator("div[class='product-grid home-page-product-grid'] strong")).toHaveText('Featured products');

    //2. Non-retrying assertion (executes immediatly, no retry)
    const title = await page.title();
    expect(title.includes('Demo Web Shop')).toBeTruthy();//no auto retry

    const welecometext = await page.locator('text=Welcome to our store').textContent();
    expect(welecometext).toContain('Welcome'); //non-retrying

    //3. Negating matcher (Applicable for both auto-retrying and non retrying assertions)
    await expect(page.locator('text=welecome to our store')).not.toBeVisible(); //auto retry
    expect(welecometext).not.toContain('Welecome'); //no-retry

    await page.waitForTimeout(5000);
}); 