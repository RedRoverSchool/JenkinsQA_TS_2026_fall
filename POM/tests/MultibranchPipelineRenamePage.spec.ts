import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { errorMessagesData } from "../testData/errorMessagesData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { globalSettings } from "../testData/globalData";


test.describe("Rename Multibranch Pipeline Configuration Tests",
	{ tag: globalSettings.tag }, () => {
	test("TC_06.002.02 | Verify error with empty name", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(ItemType.MultibranchPipeline);
		
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.multibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.clearNewNameField();		
		await expect(app.multibranchPipelineRenamePage.errorMessage()).toBeVisible();
		await expect(app.multibranchPipelineRenamePage.errorMessage()).toHaveText(errorMessagesData.emptyNameMessage);
	});
});
