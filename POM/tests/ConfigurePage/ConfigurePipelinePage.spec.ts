import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { configurePipelinePageData } from "@/POM/testData/ConfigurePage/configurePipelinePageData";

test.describe("Configure Pipeline Page Tests", () => {
	test("TC_03.003.01 | Choose Build after other project", async ({ app }: { app: App }) => {
		const projectName = jobInfoData.itemName;
		const pipelineName = `${jobInfoData.itemName}-${Date.now()}`;

		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			projectName,
			ItemType.FreestyleProject
		);

		await app.pages.configureFreestylePage.header.clickLogo();

		await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, pipelineName, ItemType.Pipeline);

		await app.pages.configurePipelinePage.clickTriggersButton();
		await app.pages.configurePipelinePage.clickBuildAfterProjectsCheckbox();
		await app.pages.configurePipelinePage.fillBuildAfterProjectsField(projectName);
		await app.pages.configurePipelinePage.clickSaveButton();

		await app.pages.statusPipelinePage.clickConfigureButton();
		await app.pages.configurePipelinePage.clickTriggersButton();

		await expect(app.pages.configurePipelinePage.buildAfterProjectsField()).toHaveValue(projectName);
	});

	test("TC_01.003.04 | Verify that description is copied from the source item", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.sourceItemName,
			ItemType.Pipeline
		);

		await app.pages.configurePipelinePage.fillDescriptionField(jobInfoData.description);
		await app.pages.configurePipelinePage.clickSaveButton();
		await app.pages.statusPipelinePage.header.clickLogo();

		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.pages.newItemPage.clickDuplicateItemOption();
		await app.pages.newItemPage.fillDuplicateItemField(jobInfoData.sourceItemName);
		await app.pages.newItemPage.clickDuplicateItemDropdownOption(jobInfoData.sourceItemName);
		await app.pages.newItemPage.clickOkButton();

		await expect(app.pages.configurePipelinePage.descriptionField()).toHaveValue(jobInfoData.description);
	});

	test("TC_03.003.02 | Verify text in a hint on Build after other project", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.sourceItemName,
			ItemType.Pipeline
		);

		await app.pages.configurePipelinePage.clickTriggersButton();
		await app.pages.configurePipelinePage.clickHelpBuildAfterProject();

		await expect(app.pages.configurePipelinePage.helpFirstParagraphBuidAfterProject()).toHaveText(
			configurePipelinePageData.textHelpFirstParagraphBuidAfterProject
		);
	});
});
