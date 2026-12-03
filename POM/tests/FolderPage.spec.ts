import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { ItemTypeByName } from "../testData/newItemPageData";
import { newItemPageData } from "../testData/newItemPageData";
import { configureFolderPageData } from "../testData/configureFolderPageData";
import { ConfigureFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFolderPage";

test.describe("US_01.002 | Folder", () => {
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

	test("TC_01.002.04 | Verify creating folder", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const folderName = newItemPageData.dashboardItemsNames.get(ItemTypeByName.Folder);
		const configurePage = await createNewItem(ItemTypeByName.Folder, folderName);
		await configurePage.clickSaveButton();

		await app.statusFolderPage.verifyUrl(new RegExp(`/job/${folderName}/?$`));
	});

	test("TC_01.002.08 | Verify folder creation with Display Name and Description", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const folderData = configureFolderPageData.folderWithDetails;

		const configureFolderPage = (await createNewItem(
			ItemTypeByName.Folder,
			folderData.name
		)) as ConfigureFolderPage;

		await configureFolderPage.fillDisplayNameField(folderData.displayName);
		await configureFolderPage.fillDescriptionField(folderData.description);
		await configureFolderPage.clickSaveButton();

		await app.statusFolderPage.header.clickLogo();
		await expect(app.homePage.itemLinkWithName(folderData.name))
			.toHaveText(folderData.displayName);
		await app.homePage.clickOnItemTypeWithName(folderData.name);

		await app.statusFolderPage.verifyUrl(
			new RegExp(`/job/${folderData.name}/?$`)
		);
		await expect(app.statusFolderPage.headingByName(folderData.displayName))
			.toBeVisible();
		await expect(app.statusFolderPage.folderDescription(folderData.description))
			.toBeVisible();
	});
});
