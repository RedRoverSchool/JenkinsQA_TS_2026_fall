import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { manageJenkinsPageData, getRandomSettingWord } from "@/POM/testData/manageJenkinsPageData";

test.describe("Manage Jenkins Page Tests", () => {
	test("TC_POM_10.001.02 | Verify redirect to Management page", async ({ app }: { app: App }) => {
		await app.pages.homePage.header.clickManageJenkinsAction();

		await expect(app.pages.manageJenkinsPage.systemConfigurationHeading()).toBeVisible();
	});

	test(`TC_POM_10.002.01 | Verify matching settings in search dropdown`, async ({ app }: { app: App }) => {
		await app.pages.homePage.header.clickManageJenkinsAction();
		const randomSettingWord = await app.pages.manageJenkinsPage.fillRandomSettingWord();

		await expect(app.pages.manageJenkinsPage.searchResultsDropdown()).toBeVisible();
		await expect(app.pages.manageJenkinsPage.searchResultsDropdown()).toContainText(randomSettingWord);
	});

	test("TC_POM_10.002.02 | Verify No results in search dropdown for non-existent setting", async ({
		app
	}: {
		app: App;
	}) => {
		await app.pages.homePage.header.clickManageJenkinsAction();
		const notExistedSetting = `${getRandomSettingWord()}@`;
		await app.pages.manageJenkinsPage.fillSearchField(notExistedSetting);

		await expect(app.pages.manageJenkinsPage.searchResultsDropdown()).toBeVisible();
		await expect(app.pages.manageJenkinsPage.noResultsMessage()).toBeVisible();
		await expect(app.pages.manageJenkinsPage.noResultsMessage()).toHaveText(
			manageJenkinsPageData.noResultsMessage
		);
	});
});
