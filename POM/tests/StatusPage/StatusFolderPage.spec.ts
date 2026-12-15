import { test, expect, type App, type Page } from "@/POM/fixtures/baseFixture";
import { ItemType, jobInfoData, SourceLink } from "@/POM/testData/jobInfoData";

test.describe("Status Folder Page Tests", () => {
	test("TC_01.002.02 | Verify folder creation with Display Name", async ({
		app,
		page
	}: {
		app: App;
		page: Page;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.Folder
		);

		await app.pages.configureFolderPage.fillDisplayNameField(jobInfoData.itemDisplayName);
		await app.pages.configureFolderPage.clickSaveButton();

		//TODO: этот ассерт нужно убрать в другой тест
		await expect(page).toHaveURL(`/job/${jobInfoData.itemName}/`);

		await expect(app.pages.statusFolderPage.pageHeading()).toBeVisible();
		await expect(app.pages.statusFolderPage.pageHeading()).toHaveText(jobInfoData.itemDisplayName);
	});

	test("TC_01.002.04 | Verify creating folder", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.Folder
		);

		await app.pages.configureFolderPage.clickSaveButton();

		await expect(app.pages.statusFolderPage.pageHeading()).toBeVisible();
		await expect(app.pages.statusFolderPage.pageHeading()).toHaveText(jobInfoData.itemName);
	});
});
