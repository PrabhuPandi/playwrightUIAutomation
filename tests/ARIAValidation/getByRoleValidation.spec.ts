import {test,expect} from '@playwright/test'

test("GetByRoleValidation ",async({page})=>{
    await page.goto("https://playwright.dev/docs/test-configuration");
    await expect(page.getByRole("button",{name: "Node.js"})).toBeVisible();
    await expect(page.getByRole("button",{name: "Node.js"})).toBeVisible();

})