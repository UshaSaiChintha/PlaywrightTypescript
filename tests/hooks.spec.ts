import {test, expect, Page} from '@playwright/test';

let page: Page;
test.beforeAll("before", async ({browser}) => {
    page = await browser.newPage();
    await page.goto("http://www.automationpractice.pl/index.php");
})



test.afterAll("after", async () => {
    await page.close();
})

// .only, .skip, fail, fixme are annotations
// @sanity @regression are tags or we can either do add {tag: ['@sanity', '@regression']}
// @ must be there for tags
// run tests via npx playwright test hooks.spec.ts --grep "@regression"
// npx playwright test hooks.spec.ts --grep "(?=.*@regression)(?=.*@sanity)" --> run tests taht have both sanity and regression tags
// npx playwright test hooks.spec.ts --grep "@regression|@sanity" -> run tests that either belong to sanity or regression
// npx playwright test hooks.spec.ts --grep "@sanity" --grep-invert "@regression" -> run tests that have sanity but not regression
// npx playwright test hooks.spec.ts --workers 4
// or npx playwright test hooks.spec.ts --workers=4
// fully parallel is true, no.of workers is 1 ---> serial mode

test("@sanity @regression annotation", async ({browserName}) => {
    test.skip(browserName === 'chromium', "skipping")
})

test.skip("skip", {tag: ['@sanity', '@regression']}, async ({page}) => {
    await page.goto("http://www.automationpractice.pl/index.php");
})

test("@sanity annotation", async ({browserName}) => {
    test.skip(browserName === 'chromium', "skipping")
})