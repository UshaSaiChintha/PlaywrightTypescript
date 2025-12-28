import {test, expect} from '@playwright/test';

// Syntax
test("title", () => {

})

// Playwright has fixtures. Fixtures are global variables. Eg -> page, browser
// Fixtures are a powerful way to set up, share, and tear down test context. Similar to TestNG/JUnit @BeforeEach / @AfterEach

// A fixture is -
// A predefined test dependency
// Automatically created before a test
// Automatically cleaned up after a test

// Built-in fixtures -> browser, context, page, request, testInfo
// Locator is also a fixture

// npx playwright test firstTest.spec.ts --reporter=html
// npx playwright show-report html-report

test("Verify page title", async ({page}) => {
    await page.goto("http://www.automationpractice.pl/index.php");

    let title:string = await page.title();

    console.log(title);

    await expect(page).toHaveTitle("My Shop");
})

test("Verify URL", async ({page}) => {

    await page.goto("http://www.automationpractice.pl/index.php");

    let url: string = await page.url();
    console.log(url);

    await expect(page).toHaveURL(/automationpractice/);
})

test("Verify URL fail", async ({page}) => {

    await page.goto("http://www.automationpractice.pl/index.php");

    let url: string = await page.url();
    console.log(url);

    await expect(page).toHaveURL(/automationice/);
})



// npm install -D allure-playwright
// npm install -g allure-commandline
// allure serve allure-results

// LLM -> system trained with huge data Eg : Chat GPT, Gemini, CLaude, Deepseek
// LLM can answer, generate content but cannot execute or perform actions
// Agent + LLM -> can perform actions by taking help of external tools like MCP
// MCP -> Model Context Protocol
// Agent mediator between LLM and MCP
// MCP connects LLM to real world tools (like browsers, databases, API's)
// MCP bridge between LLM and computer
// Github Copilot -> helps to generate code

// Playwright MCP + Github Copilot





