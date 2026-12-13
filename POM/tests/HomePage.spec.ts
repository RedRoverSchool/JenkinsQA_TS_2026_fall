import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Home Page Tests", () => {
	jobInfoData.itemTypes.forEach((itemType: ItemType) => {
		test(`RF_01.001.3${itemType} | Refactor Verify Item Creation`, async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);

			await app.configurePageFor(itemType).header.clickLogo();

			await expect(app.homePage.itemName()).toHaveCount(1);
			await expect(app.homePage.itemName()).toHaveText(jobInfoData.itemName);
		});

		test(`TC_16.001.1${itemType} | Multiple items visible on homepage`, async ({ app }: { app: App }) => {
			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);
			await app.configurePageFor(itemType).header.clickLogo();

			await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.altItemName, itemType);
			await app.configurePageFor(itemType).header.clickLogo();

			await expect(app.homePage.itemTableRow()).toHaveCount(2);
		});
	});

	test("TC_01.002.12 | Verify deleting a folder", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.Folder);
		await app.configureFolderPage.clickSaveButton();
		await app.statusFolderPage.clickDeleteFolderButton();
		await app.statusFolderPage.clickConfirmDeleteButton();

		await expect(app.homePage.itemName().filter({ hasText: jobInfoData.itemName })).not.toBeVisible();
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

		//TODO: в этом тесте ошибка! тест проходит, но путь не правильный!
		// проверить --ui пошагово

		expect(await app.homePage.getItemNames()).not.toContain(jobInfoData.copyItemName);
	});

	const itemFreestyleProject = ItemType.FreestyleProject;
	test(`TC_02.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemFreestyleProject]}`, async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			itemFreestyleProject
		);
		await app.configurePageFor(itemFreestyleProject).header.clickLogo();
		await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
		await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
		const menuList = await app.homePage.getDropdownMenuList();

		expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
	const itemTypePipeline = ItemType.Pipeline;
	test(`TC_03.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemTypePipeline]}`, async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemTypePipeline);
		await app.configurePageFor(itemTypePipeline).header.clickLogo();
		await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
		await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
		const menuList = await app.homePage.getDropdownMenuList();

		expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
	const itemTypeMultiConfigurationProject = ItemType.MultiConfigurationProject;
	test(`TC_04.001.01 | Verify dropdown configure option for ${jobInfoData.itemTypeNames[itemTypeMultiConfigurationProject]}`, async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			itemTypeMultiConfigurationProject
		);
		await app.configurePageFor(itemTypeMultiConfigurationProject).header.clickLogo();
		await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
		await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
		const menuList = await app.homePage.getDropdownMenuList();

		expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});

	test("TC_POM_06.002.01 | Verify successful rename of Multibranch Pipeline", async ({
		app
	}: {
		app: App;
	}) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.MultibranchPipeline
		);
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.renamePage.fillNewNameField(jobInfoData.renamedItemName);
		await app.renamePage.clickRenameButton();
		await app.renamePage.header.clickLogo();

		await expect(app.homePage.itemName()).toHaveText(jobInfoData.renamedItemName);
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
