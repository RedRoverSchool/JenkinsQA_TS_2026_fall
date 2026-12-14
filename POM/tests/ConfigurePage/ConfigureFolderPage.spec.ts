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
		
		await app.createItemFlow.duplicateExistedItem(
			SourceLink.NewItemLink,
			jobInfoData.copyItemName,
			jobInfoData.sourceItemName						
		);
		

		await expect(app.configureFolderPage.descriptionField()).toHaveValue(jobInfoData.description);
	});
});
