import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { errorMessagesData } from "../testData/errorMessagesData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";


test.describe("Rename Multibranch Pipeline Configuration Tests", () => {
	test("TC_06.002.02 | Verify error with empty name", {tag: "@a11y"}, async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(
					SourceLink.NewItemLink,
					jobInfoData.itemName,
					ItemType.MultibranchPipeline
				);
		
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.clearNewNameField();		
		await expect(app.multibranchPipelineRenamePage.errorMessage()).toBeVisible();
		await expect(app.multibranchPipelineRenamePage.errorMessage()).toHaveText(errorMessagesData.emptyNameMessage);
	});
});
