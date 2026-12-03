import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Configure Pipeline Page Tests", () => {
	test("TC_03.003.01 | Choose Build after other project", async ({ app }: { app: App }) => {
		const projectName = jobInfoData.itemName;
		const pipelineName = `${jobInfoData.itemName}-${Date.now()}`;

		await app.createItemFlow.createItem(
					SourceLink.NewItemLink,
					projectName,
					ItemType.FreestyleProject
				);

		await app.configureFreestylePage.clickSaveButton();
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
});
