import { BeforeAll, AfterAll, Before, After, AfterStep } from "@cucumber/cucumber";
import { chromium, Browser, Page, BrowserContext } from "@playwright/test";
import { pageFixture } from "./pageFixture";
import { before } from "node:test";

let page: Page;
let browser: Browser;
let context: BrowserContext;

BeforeAll(async function () {
    browser = await chromium.launch({ headless: true });
});

Before(async function () {
    context = await browser.newContext();
    page = await browser.newPage();
    pageFixture.page = page; 
});

AfterStep(async function ({ pickle,result }) {
        const img = await pageFixture.page.screenshot({ path: `./test-results/screenshots/${pickle.name}.png`, type: 'png' });
        await this.attach(img, 'image/png');
});

After(async function ({pickle,result}) {
    console.log(result?.status);
    if(result?.status === 'FAILED') {
        const img = await pageFixture.page.screenshot({ path: `./test-results/screenshots/${pickle.name}.png`, type: 'png' });
        await this.attach(img, 'image/png');
    }
    await pageFixture.page.close();
    await context.close();  
});


AfterAll(async function () {
   await browser.close();
});