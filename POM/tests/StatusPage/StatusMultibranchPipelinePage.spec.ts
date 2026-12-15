import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { newItemPageData } from "@/POM/testData/newItemPageData";
import { ItemTypeByName } from "@/POM/testData/jobInfoData";

test.describe("Status Multibranch Pipeline Page Tests", () => {
	test("TC_POM_06.002.03 | Verify error when renaming with empty name", async ({ app }: { app: App }) => {
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.fillItemNameField(newItemPageData.itemName);
		await app.pages.newItemPage.clickItemType(ItemTypeByName.MultibranchPipeline);
		await app.pages.newItemPage.clickOkButton();
		await app.pages.configureMultibranchPipelinePage.clickSaveButton();
		await app.pages.statusMultibranchPipelinePage.clickRenameButton();
		await app.pages.renamePage.clearNewNameField();
		await app.pages.renamePage.clickRenameButton();

		await expect(app.pages.statusMultibranchPipelinePage.errorMessage()).toBeVisible();
	});
});
