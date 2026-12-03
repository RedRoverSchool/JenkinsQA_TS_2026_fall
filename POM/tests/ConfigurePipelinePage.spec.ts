import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";
import { ConfigurePipelinePage } from "../pageObjects/pages/ConfigurePage/ConfigurePipelinePage";
import { ItemType, jobInfoData, SourceLink } from "../testData/jobInfoData";

test.describe("Configure Pipeline Page Tests", () => {
	test("TC_03.003.01 | Choose Build after other project", async ({
		app,
		createNewItem,
		navigateToHomePageFrom
	}: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
		const projectName = newItemPageData.timestampItemName();

		const configurePageProject = await createNewItem(ItemTypeByName.FreestyleProject, projectName);
		await app.configureFreestylePage.clickSaveButton();
		await navigateToHomePageFrom(configurePageProject);

		const configurePipelinePage = (await createNewItem(ItemTypeByName.Pipeline)) as ConfigurePipelinePage;

		await configurePipelinePage.clickTriggersButton();
		await configurePipelinePage.clickBuildAfterProjectsCheckbox();
		await configurePipelinePage.fillBuildAfterProjectsField(projectName);
		await configurePipelinePage.clickSaveButton();

		await app.pipelinePage.clickConfigureButton();
		await configurePipelinePage.clickTriggersButton();

		await expect(configurePipelinePage.buildAfterProjectsField()).toHaveValue(projectName);
	});

	test("TC_01.003.04 | Verify that description is copied from the source item", async ({ app }:
		{ app: App }) => {

		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.sourceItemName, ItemType.Pipeline);

		await app.configurePipelinePage.fillDescriptionField(jobInfoData.description);
		await app.configurePipelinePage.clickSaveButton();
		await app.pipelinePage.header.clickLogo();

		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.newItemPage.clickDuplicateItemOption();
		await app.newItemPage.fillDuplicateItemField(jobInfoData.sourceItemName);
		await app.newItemPage.clickDuplicateItemDropdownOption(jobInfoData.sourceItemName);
		await app.newItemPage.clickOkButton();

		await expect(app.configurePipelinePage.descriptionField()).toHaveValue(jobInfoData.description);
	});
});
