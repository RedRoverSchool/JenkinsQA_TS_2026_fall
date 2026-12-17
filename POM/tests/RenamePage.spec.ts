import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { errorMessagesData } from "@/POM/testData/errorMessagesData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Rename Page Tests", () => {
	test("TC_06.002.02 | Verify error with empty name", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.MultibranchPipeline
		);

		await app.pages.configureMultibranchPipelinePage.clickSaveButton();
		await app.pages.statusMultibranchPipelinePage.clickRenameButton();
		await app.pages.renamePage.clearNewNameField();

		await expect(app.pages.renamePage.errorMessage()).toBeVisible();
		await expect(app.pages.renamePage.errorMessage()).toHaveText(errorMessagesData.emptyNameMessage);
	});
});
