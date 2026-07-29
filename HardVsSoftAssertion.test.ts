import{test, expect} from "@playwright/test";
test('Hard Assertion and Soft Assertions', async({page})=>{
    await page.goto('https://demowebshop.tricentis.com');
        //Hard Assertions 
    // await expect(page).toHaveTitle('Demo Web Shop2'); //Failed
    // await expect(page).toHaveURL('https://demowebshop.tricentis.com');
    // const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    // await expect(logo).toBeVisible();

    // Soft Assertions
    await expect.soft(page).toHaveTitle('Demo Web Shop'); //Failed
    await expect.soft(page).toHaveURL('https://demowebshop.tricentis.com');
    const logo = page.locator("img[alt='Tricentis Demo Web Shop']");
    await expect(logo).toBeVisible();


})