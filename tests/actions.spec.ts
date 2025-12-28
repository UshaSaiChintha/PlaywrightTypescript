import {test, expect, Locator} from '@playwright/test';

test("Explain input actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#name").fill("Usha");
    await page.getByPlaceholder("Enter EMail").fill("usha123@gmail.com");
    console.log(await page.getByPlaceholder("Enter EMail").inputValue());
    await page.locator("input[value='female']").check();
    await expect(await page.locator("input[value='female']").isChecked()).toBe(true);
    await expect(page.locator("input[value='female']")).toBeChecked();
})

test("Explain checkbox actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const days:string[] = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    // for(let day of days){
    //     await page.getByLabel(day).check();
    // }

    const daysLocator: Locator[] = days.map(day => page.getByLabel(day));
    expect(daysLocator.length).toBe(7);

    for(let locate of daysLocator){
        await locate.check();
        await expect(locate).toBeChecked();
    }

    for(let locate of daysLocator.slice(-3)){
        await locate.uncheck();
        await expect(locate).not.toBeChecked();
    }

    for(let locate of daysLocator){
        if(await locate.isChecked()){
            await locate.uncheck();
            await expect(locate).not.toBeChecked();
        } else {
            await locate.check();
            await expect(locate).toBeChecked();
        }
    }

    const index:number[] = [1, 3, 6];
    for(let i of index){
        await daysLocator[i].check();
    }

    const today: string = "Sunday";
    for(let day of days){
        if(day.toLowerCase() === today.toLowerCase()){
            await page.getByLabel(day).check();
        }
    }

    await page.waitForTimeout(5000);
})

// Static Dropdowns (possible by select tag) - Single Select
test("Explain single dropdown actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator("#country").selectOption("India"); // by visible text
    await page.locator("#country").selectOption({value: 'uk'}); // by value attribute
    await page.locator("#country").selectOption({label: 'India'}); // by label
    await page.locator("#country").selectOption({index: 4}); // by index

    const dropdownOptions: Locator = page.locator("#country>option");

    await expect(dropdownOptions).toHaveCount(10); 

   let textOptions: string[] = await dropdownOptions.allTextContents();
   console.log(textOptions);
   textOptions = textOptions.map(text => text.trim());
   console.log(textOptions);
   expect(textOptions).toContain('Japan');
   for(let option of textOptions)
        console.log(option);
   await page.waitForTimeout(5000);
})

// Static Dropdowns - Multi-select
test("Explain multi dropdown actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    // await page.locator("#colors").selectOption(['Red', 'Blue', 'Green']); // by visible text
    // await page.locator("#colors").selectOption(['red', 'green', 'white']); // by value attribute
    // await page.locator("#colors").selectOption([{label: 'Red'}, {label: 'Green'}, {label: 'Yellow'}]); // by label
    await page.locator("#colors").selectOption([{index: 4}, {index: 0}]); // by index

    const dropdownOptions: Locator = page.locator("#colors>option");

    await expect(dropdownOptions).toHaveCount(7); 

   let textOptions: string[] = await dropdownOptions.allTextContents();
   console.log(textOptions);
   textOptions = textOptions.map(text => text.trim());
   console.log(textOptions);
   let sortedOptions = [...textOptions].sort();
   console.log(textOptions);
   console.log(sortedOptions);
//    expect(textOptions).toEqual(sortedOptions);
   expect(textOptions).toContain('Blue');
   for(let option of textOptions)
        console.log(option);
   await page.waitForTimeout(5000);
})


test("Explain sorted dropdown actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const dropdownOptions: Locator = page.locator("#animals>option");
    let textOptions: string[] = await dropdownOptions.allTextContents();
    console.log(textOptions);
    textOptions = textOptions.map(text => text.trim());
    console.log(textOptions);
    let sortedOptions = [...textOptions].sort();
    console.log(sortedOptions);
    expect(textOptions).toEqual(sortedOptions);
    await page.waitForTimeout(5000);
})

test("Explain duplicate dropdown actions", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    const dropdownOptions: Locator = page.locator("#colors>option");
    let textOptions: string[] = await dropdownOptions.allTextContents();
    console.log(textOptions);
    textOptions = textOptions.map(text => text.trim());
    console.log(textOptions);
    const mySet = new Set<string>();
    const myString:string[] = [];
    for(let text of textOptions){
        if(mySet.has(text)){
            myString.push(text);
        } else{
            mySet.add(text);
        }
    }
    console.log(myString);
    expect(myString.length).toBe(0);
})

// Dynamic dropdown
// Dropdowns not having select tag, comes under bootstrap.. are called hidden and dynamic dropdown
// Cmd+Shift+P in dom, the slect emulate focused page
test("Explain autosuggest dropdown actions", async ({page}) => {
    await page.goto("https://www.flipkart.com/");
    await page.locator("input[name='q']").fill("smart");
    await page.waitForTimeout(5000);
    const options:Locator =  page.locator("ul>li");
    const count = await options.count();
    console.log(count);
    console.log(await options.nth(5).innerText());
    for(let i=0;i<count;i++){
        console.log(await options.nth(i).innerText());
    }
    for(let i=0;i<count;i++){
        if(await options.nth(i).innerText() === 'smartphone'){
            options.nth(i).click();
            break;
        }
    }
    await page.waitForTimeout(5000);

});

// innerText -> for input elements
// textContent returns all text in the DOM node
// innerText returns only visible, rendered text as seen by the user.

test.only("Explain hidden dropdown actions", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.getByPlaceholder("Username").fill("Admin");
    await page.getByPlaceholder("Password").fill("admin123");
    await page.locator("[type='submit']").click();
    await page.getByText("PIM").click();
    await page.locator('form i').nth(2).click();
    await page.waitForTimeout(5000);
    const options = page.locator("div[role='listbox'] span");
    const count = await options.count()
    console.log(count);
    console.log(await options.allTextContents());
    for(let i=0;i<count;i++){
        console.log(await options.nth(i).textContent());
    }

    // const options:Locator =  page.locator("ul>li");
    // const count = await options.count();
    // console.log(count);
    // console.log(await options.nth(5).innerText());
    // for(let i=0;i<count;i++){
    //     console.log(await options.nth(i).innerText());
    // }
    // for(let i=0;i<count;i++){
    //     if(await options.nth(i).innerText() === 'smartphone'){
    //         options.nth(i).click();
    //         break;
    //     }
    // }
    await page.waitForTimeout(5000);

});