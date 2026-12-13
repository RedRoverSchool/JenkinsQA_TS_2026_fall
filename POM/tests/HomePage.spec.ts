import { expect, App } from "@/POM/fixtures/baseFixture";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { test, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { multibranchPipelinePageData } from "../testData/multibranchPipelineRenamePageData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Home Page Tests", () => {
	jobInfoData.itemTypes.forEach((itemType: ItemType) => {
		test(`RF_01.001.3${itemType} | Refactor Verify Item Creation`, async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);

			await app.configurePageFor(itemType).header.clickLogo();

			await expect(app.homePage.itemName()).toHaveText(jobInfoData.itemName);
		});
	});

	newItemPageData.itemTypes.forEach((itemType: ItemTypeByName) => {
		test(`TC_01.001.03 | Verify ${itemType} item creation`, async ({
			app,
			createNewItem,
			navigateToHomePageFrom
		}: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
			const configurePage = await createNewItem(itemType);
			await navigateToHomePageFrom(configurePage);
			await expect(app.homePage.projectStatusItemName()).toHaveCount(1);
		});

		test(`TC_16.001.01 | Verify few Projects names are visible on the Dashboard ${itemType}`, async ({
			app,
			createNewItem,
			navigateToHomePageFrom
		}: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
			const firstItemConfigurePage = await createNewItem(itemType);
			await navigateToHomePageFrom(firstItemConfigurePage);
			const secondItemConfigurePage = await createNewItem(itemType);
			await navigateToHomePageFrom(secondItemConfigurePage);

			await expect(app.homePage.projectStatusItemName()).toHaveCount(2);
		});

		test(`TC_POM_20.001.01 | Verify an item of type ${itemType} is listed among existing items on the common Dashboard`, async ({
			app,
			createNewItem,
			navigateToHomePageFrom
		}: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
			for (const [dashboardItemType, dashboardItemName] of newItemPageData.dashboardItemsNames) {
				const configurePage = await createNewItem(dashboardItemType, dashboardItemName);
				await navigateToHomePageFrom(configurePage);
			}

			const uniqueItemName = newItemPageData.timestampItemName();
			const configurePage = await createNewItem(itemType, uniqueItemName);
			await navigateToHomePageFrom(configurePage);

			await expect(app.homePage.itemLinkWithName(uniqueItemName)).toHaveCount(1);
			await expect(app.homePage.itemLinkWithName(uniqueItemName)).toHaveText(uniqueItemName);
		});
	});

	test("TC_01.002.12 | Verify deleting a folder", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.Folder);
		await app.configureFolderPage.clickSaveButton();
		await app.statusFolderPage.clickDeleteFolderButton();
		await app.statusFolderPage.clickConfirmDeleteButton();

		await expect(
			app.homePage.projectStatusItemName().filter({ hasText: jobInfoData.itemName })
		).not.toBeVisible();
	});

	test("TC_01.003.05 | Verify that item is not created from non-existing source", async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.Pipeline);

		await app.configurePipelinePage.header.clickLogo();

		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.newItemPage.clickDuplicateItemOption();
		await app.newItemPage.fillDuplicateItemField(jobInfoData.nonExistingItemName);
		await app.newItemPage.clickOkButton();
		await app.errorPage.header.clickLogo();

		expect(await app.homePage.getItemNames()).not.toContain(jobInfoData.copyItemName);
	});
	
	const itemFreestyleProject = ItemType.FreestyleProject;
	test(`TC_02.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemFreestyleProject]}`, 
		async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemFreestyleProject);
			await app.configurePageFor(itemFreestyleProject).header.clickLogo();
			await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
			await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
			const menuList = await app.homePage.getDropdownMenuList();
			
			expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
	const itemTypePipeline = ItemType.Pipeline;
	test(`TC_03.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemTypePipeline]}`, 
		async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemTypePipeline);
			await app.configurePageFor(itemTypePipeline).header.clickLogo();
			await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
			await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
			const menuList = await app.homePage.getDropdownMenuList();

			expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
	const itemTypeMultiConfigurationProject = ItemType.MultiConfigurationProject;
	test(`TC_04.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemTypeMultiConfigurationProject]}`, 
		async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemTypeMultiConfigurationProject);
			await app.configurePageFor(itemTypeMultiConfigurationProject).header.clickLogo();
			await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
			await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
			const menuList = await app.homePage.getDropdownMenuList();

			expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
	
	test("TC_POM_06.002.01 | Verify successful rename of Multibranch Pipeline", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const uniqueItemName = newItemPageData.timestampItemName();
		await createNewItem(ItemTypeByName.MultibranchPipeline, uniqueItemName);
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.multibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.fillNewNameField(multibranchPipelinePageData.newName);
		await app.multibranchPipelineRenamePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.header.clickLogo();
		await expect(app.homePage.projectStatusItemName()).toHaveText(multibranchPipelinePageData.newName);
	});

	test("TC_POM_10.001.01 | Verify visibility of Manage Jenkins option", async ({ app }: { app: App }) => {
		await expect(app.homePage.header.manageJenkinsActionLink()).toBeVisible();
		await expect(app.homePage.header.manageJenkinsIcon()).toBeVisible();
	});
});


test.describe("Home Page Accessibility Tests", { tag: "@a11y" }, () => {
	test("acc1", async ({ app }: { app: App }) => {
		const violations = await app.checkPageAccessibility();

		expect(violations).toEqual([]);
	});

	// ошибок не больше чем 10 (например) --> обычно плохо
	test("acc2", async ({ app }: { app: App }) => {
		const violations = await app.checkPageAccessibility();

		expect(violations.length).toBeLessThan(10);
	});

	// фильтруем только важные ошибки
	test("acc3", async ({ app }: { app: App }) => {
		const violations = await app.checkPageAccessibility();

		const highImpactViolations = violations.filter(
			(v) => v.impact === "critical" || v.impact === "serious"
		);

		expect(highImpactViolations).toEqual([]);
	});

	// фокусируемся на одну ошибку, например alt tag на картинке.
	test("acc4", async ({ app }: { app: App }) => {
		const violations = await app.checkPageAccessibility();

		const altTextFails = violations.filter((v) => v.id == "image-alt");

		expect(altTextFails).toEqual([]);
	});

});
