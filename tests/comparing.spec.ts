import {test, expect, Locator, Page} from '@playwright/test';

// Locator is an interface. 
// for of / in loop cant be used directly on locator elements, need to be converted to locator array using .all() to perform array actions
test("Explain comparing methods", async ({page}) => {
    await page.goto("https://demowebshop.tricentis.com/");
    const items: Locator = page.locator(".product-title");

    console.log(await items.nth(2).innerText()); // innertext returns the exact text we see on screen. Eliminates extra spaces and line breaks
    console.log(await items.nth(2).textContent()); // textContent returns everything including hidden elements, extra spaces and line breaks

    for(let index=0;index< await items.count(); index++){
        console.log(await items.nth(index).innerText());
        console.log(await items.nth(index).textContent());
        const tc: string | null = await items.nth(index).textContent();
        console.log(tc?.trim());
    }

    console.log(await items.allInnerTexts());
    console.log(await items.allTextContents());
    const productItems: string[] = await items.allTextContents();
    const trimmedItems = productItems.map(item => item.trim());
    console.log(trimmedItems);

    const productLocators: Locator[] = await items.all();
    console.log(await productLocators[1].innerText());

    for(let locator of productLocators){
        console.log(await locator.innerText());
    }

    for(let index in productLocators){
        console.log(await productLocators[index].innerText());
    }
})

test("Explain static table", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const table: Locator = page.locator("[name='BookTable'] tbody");
    await expect(table).toBeVisible();
    const items: Locator = page.locator("[name='BookTable'] tbody tr");
    const itemsFromTable: Locator = table.locator("tr"); // chaining of locators
    await expect(items).toHaveCount(7);
    await expect(itemsFromTable).toHaveCount(7);
    const itemsCount = await items.count();
    console.log(itemsCount);
    expect(itemsCount).toBe(7);
    console.log(await items.nth(0).innerText());
    const columnsFromTable: Locator = table.locator("tr th");
    console.log(await columnsFromTable.count());
    const data: Locator = itemsFromTable.nth(2).locator("td");
    console.log(await data.allInnerTexts());
    await expect(data).toHaveText([ 'Learn Java', 'Mukesh', 'Java', '500' ]);
    for(let d of await data.all()){
        console.log(await d.innerText());
    }
    for(let d of await items.all()){
        console.log(await d.innerText());
    }
    for(let i=1;i<await items.count();i++){
        console.log(await items.nth(i).innerText());
    }
    for(let d of (await items.all()).slice(1)){
        console.log(await d.innerText());
    }
    for(let d of (await items.all())){
        console.log(await d.allInnerTexts());
    }
        for(let d of (await items.all())){
        console.log(await d.innerText());
    }

    const mukeshBooks: string[] = [];
    for(let d of ((await itemsFromTable.all()).slice(1))){
        let currRow:string[] = await d.locator("td").allInnerTexts();
        if(currRow[1] === "Mukesh"){
            console.log(currRow[0]);
            mukeshBooks.push(currRow[0])
        }

    }
    console.log(mukeshBooks.length);
    expect(mukeshBooks).toHaveLength(2);

    let totalPrice:number = 0;
    for(let d of ((await itemsFromTable.all()).slice(1))){
        let currRow:string[] = await d.locator("td").allInnerTexts();
        totalPrice += parseInt(currRow[3]);
    }
    console.log(totalPrice);
    expect(totalPrice).toBe(7100);
})

test("Explain dynamic table", async ({page}) => {
    await page.goto("https://practice.expandtesting.com/dynamic-table");
    const table: Locator = page.locator(".table-striped");
    await expect(table).toBeVisible();
    const header: Locator = table.locator("thead tr");
    const body: Locator = table.locator("tbody tr");
    const headerData:string[] = await header.locator("th").allInnerTexts();
    let cpuRow = 0;
    for(let i=0;i<headerData.length;i++){
        if(headerData[i] == "CPU"){
            cpuRow = i;
            break;
        }
    }
    let chromeCPULoad:string = "";

    for(let d of await body.all()){
        const bodyData:string[] = await d.locator("td").allInnerTexts();
        if(bodyData[0] === "Chrome"){
            console.log(bodyData[cpuRow]);
            chromeCPULoad=bodyData[cpuRow];
            break;
        }
    }
    for(let d of await body.all()){
        const bodyData:string[] = await d.locator("td").allInnerTexts();
        if(bodyData[0] === "Chrome"){
            console.log(await d.locator("td:has-text('%')").innerText()); // css selector
            break;
        }
    }
    for(let d of await body.all()){
        const bodyData:string[] = await d.locator("td").allInnerTexts();
        if(bodyData[0] === "Chrome"){
            console.log(await d.locator("td", {hasText: '%'}).innerText()); // playwright
            break;
        }
    }

    let displayedChromeCPULoad = await page.locator("#chrome-cpu").innerText();
    console.log(await displayedChromeCPULoad);
    if(displayedChromeCPULoad.includes(chromeCPULoad)){
        console.log("Matches");
    }
    expect(displayedChromeCPULoad).toContain(chromeCPULoad);
    // await page.waitForTimeout(5000);
})

test("Explain pagination table", async ({page}) => {
    await page.goto("https://datatables.net/examples/basic_init/zero_configuration.html");
    let hasMorePages = true;
    while(hasMorePages){
        const tableRows = page.locator("#example tbody tr").all();
        for(let tr of await tableRows){
            console.log(await tr.innerText());
        }
        // let nextButtonDisabled = page.locator(".next.disabled");
        // let nextButton = page.locator(".next");
        let nextButton = page.locator("button[aria-label='Next']");
        let nextButtonDisabled = await nextButton.getAttribute('class');
        if(nextButtonDisabled?.includes('disabled')){
            hasMorePages = false;
            break;
        } else {
            await nextButton.click();
        }

    }
    let firstPage: Locator = page.locator("button[data-dt-idx='0']");
    await firstPage.click();
    let dropdown:Locator = page.locator("select.dt-input");
    dropdown.selectOption('25');
    await page.waitForTimeout(500);
    const tableRows = page.locator("#example tbody tr").all();
    expect(await tableRows).toHaveLength(25);
    expect((await tableRows).length).toBe(25);

    let search:Locator = page.locator("input.dt-input");
    search.fill("Unity");
    await page.waitForTimeout(500);
    const searchRows:Locator = page.locator("#example tbody tr");
    for(let d of await searchRows.all()){
        let currData:Locator = d.locator("td").nth(0);
        console.log(await currData.innerText())
        expect(await currData.innerText()).toContain("Unity");
    }
})

async function datePicker(date:string, month:string, year:string, page:Page) {
    let yearLocator = page.locator(".ui-datepicker-year");
    let monthLocator = page.locator(".ui-datepicker-month");
    while(true){
        if(await yearLocator.innerText() === year){
            if(await monthLocator.innerText() === month){
                break;
            } else {
                let givenMonthNumber = new Date(`${month} 1, 2024`).getMonth() + 1;
                let calMonthNumber = new Date(`${await monthLocator.innerText()} 1, 2024`).getMonth() + 1;
                if(calMonthNumber < givenMonthNumber)
                    await page.locator(".ui-icon-circle-triangle-e").click();
                else
                    await page.locator(".ui-icon-circle-triangle-w").click();
            }
        } else {
            if(parseInt(await yearLocator.innerText()) < parseInt(year))
                await page.locator(".ui-icon-circle-triangle-e").click();
            else
                await page.locator(".ui-icon-circle-triangle-w").click();
        }
    }
    let dateLocator = page.locator("a.ui-state-default");
    for(let d of await dateLocator.all()){
        if(await d.textContent() === date){
            d.click();
            break;
        }
    }
    
}

test("Explain jQuery date picker", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    let fillInDate: Locator = page.locator("input#datepicker");
    await expect(fillInDate).toBeVisible();
    await fillInDate.fill("04/15/1999");
    await fillInDate.click();
    datePicker("19", "May", "2026", page);
    await expect(fillInDate).toHaveValue("05/19/2026");
    await fillInDate.click();
    datePicker("15", "April", "2024", page);
    await expect(fillInDate).toHaveValue("04/15/2024");
})