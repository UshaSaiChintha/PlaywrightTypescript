import {test, expect} from "@playwright/test"

// playwright automatically dismisses dialog box
// confirm, alert, prompt are 3 types of dialogs/JS alerts
test("Explain alert dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog', (dialog) => {
        console.log(dialog.type());
        console.log(dialog.message());
        expect(dialog.type()).toContain("alert");
        dialog.accept();
    });
    await page.locator("button[id='alertBtn']").click();

})

test("Explain confirm dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog', async (dialog) => {
        console.log(dialog.type());
        console.log(dialog.message());
        expect(dialog.type()).toContain("confirm");
        // dialog.accept();
        dialog.dismiss();
    });
    await page.locator("button[id='confirmBtn']").click();
    // await expect(page.locator("#demo")).toHaveText("You pressed OK!");
    await expect(page.locator("#demo")).toHaveText("You pressed Cancel!");
})

test("Explain prompt dialog", async ({page}) => {
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.on('dialog', async (dialog) => {
        console.log(dialog.type());
        console.log(dialog.message());
        expect(dialog.type()).toContain("prompt");
        expect(dialog.defaultValue()).toContain("Harry Potter");
        dialog.accept("Usha");
        // dialog.dismiss();
    });
    await page.locator("button[id='promptBtn']").click();
    await expect(page.locator("#demo")).toContainText("Usha");
    console.log(await page.locator("#demo").textContent());
    // await expect(page.locator("#demo")).toHaveText("User cancelled the prompt.");
})