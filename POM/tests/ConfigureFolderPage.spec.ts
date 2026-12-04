import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { ItemType, jobInfoData, SourceLink } from "../testData/jobInfoData";
import { globalSettings } from "../testData/globalData";

test.describe("Configure Folder Page Tests",
	{ tag: globalSettings.tag }, () => {
	test("TC_01.003.04 | Verify that description is copied from the source item", async ({ app }:
		{ app: App }) => {

		await app.createItemFlow.createItem(ItemType.Folder, jobInfoData.sourceItemName);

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
