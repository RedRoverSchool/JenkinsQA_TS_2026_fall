import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { ItemType, jobInfoData, SourceLink } from "@/POM/testData/jobInfoData";

test.describe("Configure Folder Page Tests", () => {
	test("TC_01.003.04 | Verify that description is copied from the source item", async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.sourceItemName,
			ItemType.Folder
		);

		await app.configureFolderPage.fillDescriptionField(jobInfoData.description);
		await app.configureFolderPage.clickSaveButton();
		await app.statusFolderPage.header.clickLogo();

		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.newItemPage.clickDuplicateItemOption();
		await app.newItemPage.fillDuplicateItemField(jobInfoData.sourceItemName);
		await app.newItemPage.clickDuplicateItemDropdownOption(jobInfoData.sourceItemName);
		await app.newItemPage.clickOkButton();

		await expect(app.configureFolderPage.descriptionField()).toHaveValue(jobInfoData.description);
	});
});
