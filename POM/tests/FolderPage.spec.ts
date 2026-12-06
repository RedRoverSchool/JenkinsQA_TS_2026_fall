import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { ItemTypeByName } from "../testData/newItemPageData";
import { newItemPageData } from "../testData/newItemPageData";
import { configureFolderPageData } from "../testData/configureFolderPageData";

test.describe("US_01.002 | Folder", () => {
	test("TC_01.002.02 | Verify folder creation with Display Name", async ({
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const statusPage = await test.step("open status page of the job which was created with Display Name", async () => {
			return await createNewItem(ItemTypeByName.Folder, newItemPageData.folderName).
			then(async (configurePage) => await configurePage.fillDisplayNameField(configureFolderPageData.displayName)).
			then(async (configurePage) => await configurePage.clickSaveButton()).
			then(async (statusPage) => { 
				expect(await statusPage.getUrl()).toMatch(new RegExp(`/job/${newItemPageData.folderName}/?$`));
				return statusPage;
			});
		});

		await test.step("verify that Display Name is visible on the status page", async () => {
			await expect(statusPage.headingByName(configureFolderPageData.displayName)).toBeVisible();
		});
	});

	test("TC_01.002.04 | Verify creating folder", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const folderName = newItemPageData.dashboardItemsNames.get(ItemTypeByName.Folder);
		const configurePage = await createNewItem(ItemTypeByName.Folder, folderName);
		await configurePage.clickSaveButton();

		await expect(await app.statusFolderPage.getUrl()).toMatch(new RegExp(`/job/${folderName}/?$`));
	});
});
