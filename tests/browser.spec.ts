import {test, expect, firefox, chromium} from "@playwright/test";


// browser -> has context (like multiple chrome profiles to have multiple independent browser sessions) -> has many pages (like many tabs/pages/windows/popups)
// browser -> Chromium, Firefox, Webkit

test("Context Demo", async ({context}) => {
    let page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
})

test("Browser Context Demo", async () => {
    test.setTimeout(60000);
    let browser = await firefox.launch();
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    let page2 = await context.newPage();
    console.log(context.pages().length);
    await page2.goto("https://demo.nopcommerce.com/");
    await expect(page).toHaveTitle("Automation", {timeout: 70000});
    await expect(page).not.toHaveTitle("Automation", {timeout: 70000});
    await expect.soft(page).not.toHaveTitle("Automation", {timeout: 70000});
    await page2.waitForTimeout(3000);
    // await page.waitForLoadState(); // waiting for page to be completely loaded
})

test.only("Multi tabs Demo", async () => { // if multiple popups
    let browser = await chromium.launch();
    let context = await browser.newContext();
    let page = await context.newPage();
    await page.goto("https://testautomationpractice.blogspot.com/");
    const [childPage] = await Promise.all([context.waitForEvent('page'), page.getByText("New Tab").click()]);
    // const [childPage] = await Promise.all([context.waitForEvent('popup'), page.locator("#PopUp").click()]);
    await page.waitForTimeout(3000);

    const pages = context.pages()
    console.log(pages.length);
    console.log(await pages[0].title());
    console.log(await pages[1].title());
    console.log(await page.title());
    console.log(await childPage.title());
    

})

// Authenticated popup -
// Directly pass logins in URL --- http://username:password@the....
// or using context
// let context = await browser.newContext({httpCredentials: {username: "admin", password : "admin123"}});

// Playwright performs a range of actionability checks on the elements before making actions to ensure these actions behave as expected. 
// It auto-waits for all the relevant checks to pass and only then performs the requested action. 
// If the required checks do not pass within the given timeout, action fails with the TimeoutError.

// Playwright includes auto-retrying assertions that remove flakiness by waiting until the condition is met, similarly to auto-waiting before actions.

// page.getByText("New Tab").click({force: true}) ---> forcing to skip actionability checks on actions
// actions -> 30s ; assertions -> 5s ;


