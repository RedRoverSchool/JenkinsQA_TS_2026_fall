import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";
import { globalSettings } from "../testData/globalData";

test.describe("US_06.002 | Multibranch Pipeline Configuration > Rename", 
	{ tag: globalSettings.tag },() => {
	test("TC_POM_06.002.03 | Verify error when renaming with empty name", async ({ app }: { app: App }) => {
		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(newItemPageData.itemName);
		await app.newItemPage.clickItemType(ItemTypeByName.MultibranchPipeline);
		await app.newItemPage.clickOkButton();
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.multibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.clearNewNameField();
		await app.multibranchPipelineRenamePage.clickRenameButton();
		await expect(app.multibranchPipelinePage.errorMessage()).toBeVisible();
	});
});
