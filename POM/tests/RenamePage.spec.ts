import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { errorMessagesData } from "@/POM/testData/errorMessagesData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Rename Page Tests", () => {
	test("TC_06.002.02 | Verify error with empty name", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.MultibranchPipeline
		);

		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.renamePage.clearNewNameField();

		await expect(app.renamePage.errorMessage()).toBeVisible();
		await expect(app.renamePage.errorMessage()).toHaveText(errorMessagesData.emptyNameMessage);
	});
});
