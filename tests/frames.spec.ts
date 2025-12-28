import {test, expect} from "@playwright/test"

// run tests serially
// test.describe.configure({mode: 'serial'}); 
/// in parallel mode, 5 tests 6 workers are given.. it takes only 5 of them

// iframe/inline frame is like a page embedded in another
// Generally used to embed external content like videos or other web pages into the web page without affecting others

test("Explain frames", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");
    console.log(page.frames().length);

    // we interact with frames either via url or frame name or using frame locator
    const frame1 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_1.html"});
    if(frame1){
        // await frame1.locator("[name='mytext1']").fill("Usha");
        await frame1.fill("[name='mytext1']", "Usha");
        await expect(frame1.locator("[name='mytext1']")).toHaveValue("Usha");
    }
})

test("Explain frames using framelocator", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame1 = page.frameLocator("[src='frame_1.html']");
    if(frame1){
        await frame1.locator("[name='mytext1']").fill("Usha");
        await expect(frame1.locator("[name='mytext1']")).toHaveValue("Usha");
    }
})

test("Explain inner frames", async ({page}) => {
    await page.goto("https://ui.vision/demo/webtest/frames/");

    const frame3 = page.frame({url: "https://ui.vision/demo/webtest/frames/frame_3.html"});
    if(frame3){
        await frame3.locator("[name='mytext3']").fill("Usha");
        await expect(frame3.locator("[name='mytext3']")).toHaveValue("Usha");
        console.log(frame3.childFrames().length);
        const childFrame = frame3.childFrames()
        const radio = childFrame[0].getByLabel("I am a human");
        await radio.check();
        await expect(radio).toBeChecked();
    }
})