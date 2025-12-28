import { expect, Locator, test } from "@playwright/test";

// Built-in locators

// page.getByAltText() to locate an element, usually image, by its text alternative. alt is an attribute
test("Exercise for getByAltText locator", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    const logo: Locator = page.getByAltText("nopCommerce demo store");
    await expect(logo).toBeVisible();
})

// // page.getByText() to locate by text content. Use it for non-interactive elements. text is the value
test("Exercise for getByText locator", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    const text: Locator = page.getByText("Welcome to our store");
    await expect(text).toBeVisible();
    await expect(page.getByText("Welcome to")).toBeVisible(); // substring
    await expect(page.getByText(/Welcome\s+To\s+Our\s+Store/i)).toBeVisible(); // case insensitive regexp
})

// page.getByRole() to locate by explicit and implicit accessibility attributes. Use it for interactive elements. 
// role is w3c specification of aria elements. its not an attribute
test("Exercise for getByRole locator", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    const register: Locator = page.getByRole("link", {name: 'Register'});
    await register.click();
    const heading: Locator = page.getByRole("heading", {name: 'Register'});
    await expect(heading).toBeVisible();
})

// page.getByLabel() to locate a form control by associated label's text. label is tag name
test("Exercise for getByLabel locator", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    const register: Locator = page.getByRole("link", {name: 'Register'});
    await register.click();
    const heading: Locator = page.getByRole("heading", {name: 'Register'});
    await expect(heading).toBeVisible();
    await page.getByLabel('First name:').fill("Usha Sai");
    await page.getByLabel('Last name:').fill("Chintha");
    await page.getByLabel('Email:').fill("usha@gmail.com");
})

// page.getByPlaceholder() to locate an input by placeholder. placeholder is an attribute
test("Exercise for getByPlaceholder locator", async ({page}) => {
    await page.goto("https://demo.nopcommerce.com/");
    const register: Locator = page.getByRole("link", {name: 'Register'});
    await register.click();
    const heading: Locator = page.getByRole("heading", {name: 'Register'});
    await expect(heading).toBeVisible();
    await page.getByPlaceholder("Search store").fill("dress");
})

// page.getByTitle() to locate an element by its title attribute.
// page.getByTestId() to locate an element based on its data-testid attribute (other attributes can be configured via playwright.config.ts).
// XPath -> XML Path. syntax to navigate through elements and attributes in XML document
// absolute -> full, Eg : /html/body/div[2]/..... ; relative -> partial, Eg : //*[@name="search"][@name2="search2"]... * or tagName. Can also be like //*[@name="search" and/or @name2="search2" ....];

test("Exercise for Xpath locator", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const welcome: Locator = page.locator("//html/body/div[4]/div[1]/div[4]/div[3]/div/div/div[2]/div[1]/h2");
    // page.locator("html=/html/body/div[4]/div[1]/div[4]/div[3]/div/div/div[2]/div[1]/h2")
    // page.locator("css=/html/body/div[4]/div[1]/div[4]/div[3]/div/div/div[2]/div[1]/h2")
    await expect(welcome).toHaveText("Welcome to our store");
    await expect(page.locator("//div[@class='product-grid home-page-product-grid']")).toBeVisible();
    await expect(page.locator("//div[contains(@class,'home-page-product')]")).toBeVisible();
    const products: Locator = page.locator("//h2/a[contains(@href, 'computer')]");
    const countProducts:number = await products.count();
    expect(countProducts).toBeGreaterThan(0);
    console.log(await products.first().textContent());
    console.log(await products.last().textContent());
    console.log(await products.nth(2).textContent());
    let titles:string[] = await products.allTextContents()
    console.log(titles);
    for(let title of titles){
        console.log(title);
    }

    const buildProducts: Locator = page.locator("//h2/a[starts-with(@href, '/build')]");
    console.log(await buildProducts.count());
    await expect(page.locator("//a[text()='Register']")).toBeVisible(); 
    // await expect(page.locator("//a[normalize-space()='Register']")).toBeVisible();  .. ignores spaces
    await expect(page.locator("//div[@class='column follow-us']//li[position()=3]")).toBeVisible();
    await expect(page.locator("//div[@class='column follow-us']//li[last()]")).toBeVisible();
    await page.waitForTimeout(2000);
})

// XPath axes -
// self, parent, child, ancestor, descendent, following => sibling along with their childs.. grand childs... , preceding, following-sibling, preceding-sibling
test("Exercise for XPath axes locator", async ({page}) => {
    await page.goto("https://www.w3schools.com/html/html_tables.asp");
    await expect(page.locator("//td[text()='Germany']/self::td")).toHaveText("Germany");
    await expect(page.locator("//td[text()='Germany']/parent::tr")).toContainText("Germany");
    await expect(page.locator("//td[text()='Germany']/ancestor::table")).toHaveAttribute('id', 'customers');
})

// CSS -
// tag#id or #id, tag.class or .class, tag[attribute=value] or [attribute=value], tag.class[attribute=value].....
// absolute path html>body>div>h1>div:nth-child(2)....
// not possible to look for parent or ancestors using CSS. Top-down approach
// [class^='ma']... ^ means starts with
// [class$='th']... $ means ends with
// [class*='at']... * means contains
// :not([id='para]).. negation

// npm init playwright@latest
// Java -> pom.xmlnodeJS -> package.json
// Npm -> installation (node package manager)
// Npx -> execution (node package executor)
// Test function -> create test cases
// Expect function -> for assertions
// Synchronous -> step by step Eg : console.log
// Asynchronous -> third party connections like to file or DB or trying to open browser or go to url I.e background activities
// Promise -> some kind of task happening in background
// Task successful -> promise is resolved, else rejected
// After Promise statements must have await to make sure to wait
// Step 1
// Await step 2
// Await step 3 …..

// To use await, the function must be defined asynchronous

// Hard assertions-> one fails below not executes
// To have multiple assertions in a function, use soft assertions 

// npx playwright test -> run tests
// npx playwright test firstTest.spec.ts -> run all tests in a specific file
// npx playwright test firstTest.spec.ts --project=chromium -> run tests in a specific browser
// npx playwright show-report -> see by default generated HTML report
// npx playwright test firstTest.spec.ts example.spec.ts --project=chromium -> running tests in multiple files
// npx playwright test -g "url" -> run tests who have url as name in them (-g signifies global I.e of all tests run the ones that have url in test name)
// npx playwright test --ui -> run tests in UI mode
// npx playwright test -g "url" --debug -> debug tests
// npx playwright test --headed -> headed mode

// Worker -> represents one single browser instance

// Playwright -> internally uses web socket protocol (Selenium uses W3C, so internally runs HTTP calls)

// HTTP -> sends request and gets response
// Selenium -> getTitle, getURL.. for every method one connection is made, which make it slow

// Playwright -> uses web socket, for methods initial connection is made and will be closed once after execution is done. So faster

// Locator -> helps locate the element
// Playwright -> has auto-wait and retry ability (similar to fluent wait in selenium)

// DOM -> Document Object Model. Inspect, we get DOM generated by HTML of page. Its API interface provided by browser itself.
// HTML -> source code

// Await needed if 
// - Statement returning a promise
// - Statement is doing an action on element

// HTML Element	Implicit ARIA Role
// <header>	banner
// <nav>	navigation
// <main>	main
// <section>	region (if accessible name exists)
// <article>	article
// <aside>	complementary
// <footer>	contentinfo
// <address>	group
// <h1>–<h6>	heading
// <p>	paragraph (no ARIA role)
// <strong>	strong (no ARIA role)
// <em>	emphasis (no ARIA role)
// <blockquote>	blockquote
// <hr>	separator
// <form>	form
// <label>	label
// <input type="text">	textbox
// <input type="password">	textbox
// <input type="checkbox">	checkbox
// <input type="radio">	radio
// <input type="submit">	button
// <textarea>	textbox
// <select>	combobox
// <option>	option
// <fieldset>	group
// <legend>	label
// <button>	button
// <a href="">	link
// <details>	group
// <summary>	button
// <dialog>	dialog
// HTML Element	ARIA Role
// <table>	table
// <thead>	rowgroup
// <tbody>	rowgroup
// <tr>	row
// <th>	columnheader / rowheader
// <td>	cell
// <ul>	list
// <ol>	list
// <li>	listitem
// <dl>	list
// <dt>	term
// <dd>	definition
  
// npx playwright codegen -o tests/example.spec.ts —> directly record and get the code 
// npx playwright codegen -o tests/example.spec.ts —device “iPhone 15” —> run on mobile browser 
// npx playwright codegen -o tests/example.spec.ts —browser firefox —> run on Firefox browser 
// npx playwright codegen -o tests/example.spec.ts —viewport-size “1280,720” —> runs of bowser of specified size

// Codegen -> helps generate tests.. also called test runner
// We can debug and find locators too

// npx playwright test firstTest.spec.ts —trace on —> creates trace file for that specific test
// npx playwright show-trace trace.zip —> to view the trace