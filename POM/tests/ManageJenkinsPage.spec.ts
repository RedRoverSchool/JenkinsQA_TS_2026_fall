import { test, expect, App } from "@/POM/fixtures/baseFixture";

test.describe("Manage Jenkins Page Tests", () => {
    test("TC_POM_10.001.02 | Verify redirect to Management page", async ({ app }: { app: App }) => {
        await app.homePage.header.clickManageJenkinsAction();

        await expect(app.manageJenkinsPage.systemConfigurationHeading()).toBeVisible();
    });

    test(`TC_POM_10.002.01 | Verify that matching  setting appear in the dropdown when searching on the Manage Jenkins page`, async ({ app }: { app: App }) => {
        await app.homePage.header.clickManageJenkinsAction();
        const randomSettingWord = await app.manageJenkinsPage.fillRandomSettingWord();

        await expect(app.manageJenkinsPage.searchResultsDropdown()).toBeVisible();
        await expect(app.manageJenkinsPage.searchResultsDropdown()).toContainText(randomSettingWord);
    });
});