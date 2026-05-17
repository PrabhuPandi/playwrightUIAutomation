import {test,expect} from '@playwright/test'

test("GetByTextValidation ",async({page})=>{
    await page.goto("https://playwright.dev/docs/test-configuration");
    await expect(page.getByText("Node.js")).toBeVisible();

})