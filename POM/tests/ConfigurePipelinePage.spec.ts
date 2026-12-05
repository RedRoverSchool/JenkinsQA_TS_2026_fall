import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { configurePipelinePageData } from "../testData/configurePipelinePageData";

test.describe("Configure Pipeline Page Tests", () => {
	test("TC_03.003.01 | Choose Build after other project", async ({ app }: { app: App }) => {
		const projectName = jobInfoData.itemName;
		const pipelineName = `${jobInfoData.itemName}-${Date.now()}`;

		await app.createItemFlow.createItem(
					SourceLink.NewItemLink,
					projectName,
					ItemType.FreestyleProject
				);

		await app.configureFreestylePage.header.clickLogo();

		await app.createItemFlow.createItem(
					SourceLink.NewItemLink,
					pipelineName,
					ItemType.Pipeline
				);

		await app.configurePipelinePage.clickTriggersButton();
		await app.configurePipelinePage.clickBuildAfterProjectsCheckbox();
		await app.configurePipelinePage.fillBuildAfterProjectsField(projectName);
		await app.configurePipelinePage.clickSaveButton();

		await app.statusPipelinePage.clickConfigureButton();
		await app.configurePipelinePage.clickTriggersButton();

		await expect(app.configurePipelinePage.buildAfterProjectsField()).toHaveValue(projectName);
	});

	test("TC_01.003.04 | Verify that description is copied from the source item", async ({ app }:
		{ app: App }) => {

		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.sourceItemName, ItemType.Pipeline);

		await app.configurePipelinePage.fillDescriptionField(jobInfoData.description);
		await app.configurePipelinePage.clickSaveButton();
		await app.statusPipelinePage.header.clickLogo();

		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.newItemPage.clickDuplicateItemOption();
		await app.newItemPage.fillDuplicateItemField(jobInfoData.sourceItemName);
		await app.newItemPage.clickDuplicateItemDropdownOption(jobInfoData.sourceItemName);
		await app.newItemPage.clickOkButton();

		await expect(app.configurePipelinePage.descriptionField()).toHaveValue(jobInfoData.description);
	});

	test("TC_03.003.02 | Verify text in a hint on Build after other project", async ({ app }: 
        { app: App }) => {
        await app.createItemFlow.createItem(
					SourceLink.NewItemLink,
					jobInfoData.sourceItemName,
					ItemType.Pipeline
				);

        await app.configurePipelinePage.clickTriggersButton();
        await app.configurePipelinePage.clickHelpBuildAfterProject();

        await expect(app.configurePipelinePage.helpFirstParagraphBuidAfterProject()).toHaveText(configurePipelinePageData.textHelpFirstParagraphBuidAfterProject);
    });
});
