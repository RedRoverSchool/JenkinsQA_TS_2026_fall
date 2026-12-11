import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { freestyleConfigEnv } from "../testData/configureFreestylePageData";

test.describe("Configure Freestyle Project Page Tests", () => {
	test.beforeEach("Create Freestyle project", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.FreestyleProject
		);
	});

	test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
		await expect(app.configureFreestylePage.buildStepsSection()).toBeVisible();
	});

	test("TC_02.008.01 | Verify Save button is visible and active", async ({ app }: { app: App }) => {
		const saveButton = app.configureFreestylePage.saveButton();

		await expect(saveButton).toBeVisible();
		await expect(saveButton).toBeEnabled();
	});

	test("TC_02.005.02 | User can select and save 'Environment' options", async ({ app }: { app: App }) => {
		const checkboxes = app.configureFreestylePage.environmentCheckboxes();
		const count = await checkboxes.count();

		await test.step("User can check all 'Environment' checkboxes and save", async () => {
			await app.configureFreestylePage.clickSideMenuButton("Environment");
			await app.configureFreestylePage.checkEnvironmentCheckboxes();

			for (let i = 0; i < count; i++) {
				await expect(checkboxes.nth(i)).toBeChecked();
			}

			app.configureFreestylePage.clickSaveButton();
		});

		await test.step("All 'Environment' checkboxes are checked after saving", async () => {
			await app.statusFreestylePage.clickConfigureButton();
			await app.configureFreestylePage.clickSideMenuButton("Environment");

			for (let i = 0; i < count; i++) {
				await expect(checkboxes.nth(i)).toBeChecked();
			}
		});
	});
});