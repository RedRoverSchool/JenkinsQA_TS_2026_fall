import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { newItemPageData } from "@/POM/testData/newItemPageData";
import { ItemTypeByName } from "@/POM/testData/jobInfoData";

test.describe("Status Multibranch Pipeline Page Tests", () => {
	test("TC_POM_06.002.03 | Verify error when renaming with empty name", async ({ app }: { app: App }) => {
		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(newItemPageData.itemName);
		await app.newItemPage.clickItemType(ItemTypeByName.MultibranchPipeline);
		await app.newItemPage.clickOkButton();
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.renamePage.clearNewNameField();
		await app.renamePage.clickRenameButton();

		await expect(app.statusMultibranchPipelinePage.errorMessage()).toBeVisible();
	});
});
