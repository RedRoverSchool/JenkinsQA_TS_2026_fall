import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { ItemType, jobInfoData, SourceLink } from "@/POM/testData/jobInfoData";

test.describe("Configure Folder Page Tests", () => {
	test("TC_01.003.04 | Verify that description is copied from the source item", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.sourceItemName,
			ItemType.Folder
		);

		await app.pages.configureFolderPage.fillDescriptionField(jobInfoData.description);
		await app.pages.configureFolderPage.clickSaveButton();
		await app.pages.statusFolderPage.header.clickLogo();

		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.pages.newItemPage.clickDuplicateItemOption();
		await app.pages.newItemPage.fillDuplicateItemField(jobInfoData.sourceItemName);
		await app.pages.newItemPage.clickDuplicateItemDropdownOption(jobInfoData.sourceItemName);
		await app.pages.newItemPage.clickOkButton();

		await expect(app.pages.configureFolderPage.descriptionField()).toHaveValue(jobInfoData.description);
	});
});
