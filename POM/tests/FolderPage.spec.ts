import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { ItemTypeByName } from "../testData/jobInfoData";
import { newItemPageData } from "../testData/newItemPageData";
import { configureFolderPageData } from "../testData/configureFolderPageData";
import { ConfigureFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFolderPage";
import { globalSettings } from "../testData/globalData";

test.describe("US_01.002 | Folder",
	{ tag: globalSettings.tag }, () => {
	test("TC_01.002.02 | Verify folder creation with Display Name", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const configureFolderPage = (await createNewItem(
			ItemTypeByName.Folder,
			newItemPageData.folderName
		)) as ConfigureFolderPage;
		await configureFolderPage.fillDisplayNameField(configureFolderPageData.displayName);
		await configureFolderPage.clickSaveButton();

		await app.statusFolderPage.verifyUrl(new RegExp(`/job/${newItemPageData.folderName}/?$`));
		await expect(app.statusFolderPage.headingByName(configureFolderPageData.displayName)).toBeVisible();
	});

	test("TC_01.002.04 | Verify creating folder",
		{ tag: globalSettings.tag }, async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const folderName = newItemPageData.dashboardItemsNames.get(ItemTypeByName.Folder);
		const configurePage = await createNewItem(ItemTypeByName.Folder, folderName);
		await configurePage.clickSaveButton();

		await app.statusFolderPage.verifyUrl(new RegExp(`/job/${folderName}/?$`));
	});
});
