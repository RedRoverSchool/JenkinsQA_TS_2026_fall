import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { globalSettings } from "../testData/globalData";

test.describe("Manage Jenkins Page Tests",
    { tag: globalSettings.tag }, () => {
    test("TC_POM_10.001.02 | Verify redirect to Management page", 
        async ({ app }: { app: App }) => {
        await app.homePage.header.clickManageJenkinsAction();

        await expect(app.manageJenkinsPage.systemConfigurationHeading()).toBeVisible();
    });

    test(`TC_POM_10.002.01 | Verify matching settings in search dropdown`, async ({ app }: { app: App }) => {
        await app.homePage.header.clickManageJenkinsAction();
        const randomSettingWord = await app.manageJenkinsPage.fillRandomSettingWord();

        await expect(app.manageJenkinsPage.searchResultsDropdown()).toBeVisible();
        await expect(app.manageJenkinsPage.searchResultsDropdown()).toContainText(randomSettingWord);
    });
});