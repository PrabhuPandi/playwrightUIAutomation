import {test,expect} from '@playwright/test'

test("GetByRoleValidation ",async({page})=>{
    await page.goto("https://playwright.dev/docs/test-configuration");
    await page.waitForTimeout(2000)
    await expect(page.getByRole("button",{name: "Node.js"})).toBeVisible();

})