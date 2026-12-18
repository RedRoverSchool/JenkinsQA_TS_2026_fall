import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Configure Freestyle Project Page Tests", () => {
	test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.FreestyleProject
		);

		await expect(app.pages.configureFreestylePage.buildStepsSection()).toBeVisible();
	});

	test("TC_02.008.01 | Verify Save button is visible and active", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.FreestyleProject
		);

		const saveButton = app.pages.configureFreestylePage.saveButton();

		await expect(saveButton).toBeVisible();
		await expect(saveButton).toBeEnabled();
	});

	test("TC_02.001.03 | Verify configuration menu visibility and accessibility", async ({ app }: { app: App }) => {
		await test.step("Create a Freestyle project and return to the dashboard", async () => {
			await app.flows.createItemFlow.createItem(
				SourceLink.NewItemLink,
				jobInfoData.itemName,
				ItemType.FreestyleProject
			);
			await app.pages.configureFreestylePage.clickSaveButton();
			await app.pages.homePage.header.clickLogo();
		});

		await test.step("Open the project's dropdown menu and check the options", async () => {
			await app.pages.homePage.hoverItem(jobInfoData.itemName);
			await app.pages.homePage.clickItemDropdownButton(jobInfoData.itemName);

			const options = await app.pages.homePage.getItemDropdownOptions();
			
			await expect(options.map((text) => text.trim()).sort()).toEqual([...Object.values(jobInfoData.jobPopupOptions)].sort());
			
		});
	});
});
