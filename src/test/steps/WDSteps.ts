import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { Browser, Page, expect } from '@playwright/test';
import { pageFixture } from "../../hooks/pageFixture";

setDefaultTimeout(60 * 1000 * 2); // Set default timeout to 60 seconds

Given('the user is on the landing page for the WD site', async function () {
    await pageFixture.page.goto('https://viewpoint.glasslewis.com/WD/?siteId=DemoClient');
});

When('the Country filter is available', async function () {
    await pageFixture.page.getByRole('heading', { name: 'Country' }).isVisible();
    
});

When('the user selects {string} from the Country filter list on the left panel', async function (country) {
    await pageFixture.page.locator(`//label[contains(@id, '${country}')]`).click();
    console.log(`Selected country: ${country}`);
});

When('click on Update button for the country filter list', async function () {
    await pageFixture.page.getByLabel('Country Filter').getByRole('button', { name: 'Update' }).click();
});

Then('the grid displays all meetings that are associated with the country {string} on the page', async function (country) {
    await pageFixture.page.getByRole('listitem').getByText('1', { exact: true }).click();
    await pageFixture.page.locator(`//div[@id='grid']`).isVisible();
    await expect(pageFixture.page.locator('//tbody[@role="rowgroup"]//tr[1]//td[5]')).toContainText(country);
    const rowCount = await pageFixture.page.locator('//tbody[@role="rowgroup"]//tr').count();
    const columnCount = await pageFixture.page.locator('//tbody[@role="rowgroup"]//tr[1]//td').count();

    console.log(`Row Count: ${rowCount}, Column Count: ${columnCount}`);

    for (let i: number = 1; i <= rowCount; i++) {
        for (let j: number = 1; j <= columnCount; j++) {
            const cellText = await pageFixture.page.locator(`//tbody[@role="rowgroup"]//tr[${i}]//td[${j}]`).innerText();
            if (j == 5)
            {
                expect(cellText).toContain(country);
            }
            console.log(`Row ${i}, Column ${j}: ${cellText}`);
        }
    
    }
    
});

When('the user searches for the company {string} in the top right search bar', async function (company) {
    await pageFixture.page.getByRole('combobox', { name: 'Search for a company' }).fill(company);
});

When('the user clicks on the {string} hyperlink from the search results', async function (company) {
    await pageFixture.page.getByRole('option', { name: `${company} -` }).click();
});

Then('the user lands on the vote card page containing the vote table', async function () {
    await pageFixture.page.locator("//div[@id='detail-meetings-table-container']").isVisible();  
    await pageFixture.page.getByRole('navigation').isVisible();
});

Then('{string} should appear in the top banner.', async function (company) {
    await pageFixture.page.getByRole('heading', { name: company }).isVisible();
    const companyText = await pageFixture.page.getByRole('heading', { name: company }).innerText();
    console.log(`Company text in banner: ${companyText}`);
});

