import { test, expect, type App } from "@/POM/fixtures/itemCreationFixtures";
import { SourceLink, ItemType, jobInfoData, ItemTypeByName } from "@/POM/testData/jobInfoData";
import { ItemCreationFixtures } from "../fixtures/itemCreationFixtures";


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

	for (const invalidName of jobInfoData.invalidNames) {
		test(`TC_POM_01.001.29 | Verify a new item with invalid name "${invalidName}" is not created with force submited form`, async ({
			app
		}: {
			app: App;
		}) => {
			await app.createItemFlow.forceSumbitNewItemForm(SourceLink.NewItemLink, invalidName,ItemType.FreestyleProject);
			await app.newItemPage.header.clickLogo();
			await expect(app.homePage.itemTableRow()).toHaveCount(0);
		});
	}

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
const itemTypeFreestyleProject = ItemTypeByName.FreestyleProject;
test.describe(`Home Page Tests - ${itemTypeFreestyleProject}`, () => {
	test.use({dashboardItemType:itemTypeFreestyleProject});
	test(`TC_02.001.01 | Verify dropdown configure option for ${itemTypeFreestyleProject}`, 
		async ({ app, dashboardItem }: { app: App }  & ItemCreationFixtures) => {
			const menuList = await app.homePage.getDropdownMenuList(dashboardItem.name);
			expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});
});
const itemTypePipeline = ItemTypeByName.Pipeline
test.describe(`Home Page Tests - ${itemTypePipeline}`, () => {
	test.use( itemTypePipeline );
	test(`TC_03.001.01 | Verify dropdown configure option for ${itemTypePipeline}`, 
		async ({ app, dashboardItem }: { app: App }  & ItemCreationFixtures) => {
		const menuList = await app.homePage.getDropdownMenuList(dashboardItem.name);
		expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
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
