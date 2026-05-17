import {test,expect} from '@playwright/test';

//test.describe.configure({mode: 'serial'});

test("Title validatation @title", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
    // Printing the page title
    const pageTitle= await page.title();
    console.log("Page title is "+await page.title());
    await expect(page).toHaveTitle(pageTitle);
});

test("URL validatation1", async ({ page }) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
      // Printing the page title
     // const pageTitle= await page.title();
     // console.log("Current Page URL is "+await page.title()) ;
      await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');
  });