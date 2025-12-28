import {test, expect} from '@playwright/test';

test("Verify page title", async ({page, context}) => {
    context.tracing.start({screenshots: true, snapshots: true});
    await page.goto("http://www.automationpractice.pl/index.php");
    const timestamp = Date.now();
    await page.screenshot({path: 'screenshots/basicTest' + timestamp + '.png'});
    await page.screenshot({path: 'screenshots/basicTestFull' + timestamp + '.png', fullPage: true});
    const logo = await page.locator(".logo");
    await logo.screenshot({path: 'screenshots/logoTestFull' + timestamp + '.png'});
    let title:string = await page.title();

    console.log(title);

    await expect(page).toHaveTitle("My Shop");
    await expect(page).toHaveTitle("My Shop Fail");
    context.tracing.stop({path: 'trace.zip'});
})

// Tracing can be done via command line, via playwright-config file or in test itself