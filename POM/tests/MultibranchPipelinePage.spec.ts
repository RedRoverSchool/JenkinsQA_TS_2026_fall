import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { ItemTypeByName, newItemPageData } from "../testData/newItemPageData";

test.describe("US_06.002 | Multibranch Pipeline Configuration > Rename", () => {
	test("TC_POM_06.002.03 | Verify error when renaming with empty name", async ({ app }: { app: App }) => {
		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(newItemPageData.itemName);
		await app.newItemPage.clickItemType(ItemTypeByName.MultibranchPipeline);
		await app.newItemPage.clickOkButton();
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.clearNewNameField();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await expect(app.statusMultibranchPipelinePage.errorMessage()).toBeVisible();
	});
});
