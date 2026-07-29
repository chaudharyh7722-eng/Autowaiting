import{test, expect} from "@playwright/test";
test('Auto-wating and forcing', async({page})=>{
    test.setTimeout(50000) // 50 sec for test timeout for specific test
    test.slow();//90 sec (default timeout is 30 sec)
    await page.goto('https://demowebshop.tricentis.com/');

    //Assertions - Auto wait works
    await expect(page).toHaveURL('https://demowebshop.tricentis.com', {timeout:10000}); //specific assertions timeout
    await expect(page.locator('text=Welcome to our store')).toBeVisible({timeout: 10000})

    //Actions - Auto Wait Works
    await page.locator('#small-searchterms').fill('Laptop', {force:true}); //Search Box - Force action(It will not so actionalibity)
    await page.locator('.button-1.search-box-button').click({force:true}); //clicking on search button - force action

});