import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData, ItemTypeByName } from "@/POM/testData/jobInfoData";


test.describe("Home Page Tests", () => {
	jobInfoData.itemTypes.forEach((itemType: ItemType) => {
		test(`RF_01.001.3${itemType} | Refactor Verify Item Creation`, async ({ app }: { app: App }) => {
			await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);

			await app.configurePageFor(itemType).header.clickLogo();

			await expect(app.pages.homePage.itemName()).toHaveCount(1);
			await expect(app.pages.homePage.itemName()).toHaveText(jobInfoData.itemName);
		});

		test(`TC_16.001.1${itemType} | Multiple items visible on homepage`, async ({ app }: { app: App }) => {
			await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);
			await app.configurePageFor(itemType).header.clickLogo();

			await app.flows.createItemFlow.createItem(
				SourceLink.NewItemLink,
				jobInfoData.altItemName,
				itemType
			);
			await app.configurePageFor(itemType).header.clickLogo();

			await expect(app.pages.homePage.itemTableRow()).toHaveCount(2);
		});
	});

	for (const invalidName of jobInfoData.invalidNames) {
		test(`TC_POM_01.001.29 | Verify a new item with invalid name "${invalidName}" is not created with force submited form`, async ({
			app
		}: {
			app: App;
		}) => {
			await app.createItemFlow.createItemByKeyboard(SourceLink.NewItemLink, invalidName,ItemType.FreestyleProject);
			await app.newItemPage.header.clickLogo();
			await expect(app.homePage.itemTableRow()).toHaveCount(0);
		});
	}

	test("TC_01.002.12 | Verify deleting a folder", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.Folder
		);

		await app.pages.configureFolderPage.clickSaveButton();
		await app.pages.statusFolderPage.clickDeleteFolderButton();
		await app.pages.statusFolderPage.clickConfirmDeleteButton();

		await expect(
			app.pages.homePage.itemName().filter({ hasText: jobInfoData.itemName })
		).not.toBeVisible();
	});

	test("TC_01.003.05 | Verify that item is not created from non-existing source", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.Pipeline
		);

		await app.pages.configurePipelinePage.header.clickLogo();

		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.fillItemNameField(jobInfoData.altItemName);
		await app.pages.newItemPage.clickDuplicateItemOption();
		await app.pages.newItemPage.fillDuplicateItemField(jobInfoData.nonExistingItemName);
		await app.pages.newItemPage.clickOkButton();

		await app.pages.errorPage.header.clickLogo();

		expect(await app.pages.homePage.getItemNames()).not.toContain(jobInfoData.altItemName);
	});

	test("TC_POM_06.002.01 | Verify successful rename of Multibranch Pipeline", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.MultibranchPipeline
		);

		await app.pages.configureMultibranchPipelinePage.clickSaveButton();
		await app.pages.statusMultibranchPipelinePage.clickRenameButton();
		await app.pages.renamePage.fillNewNameField(jobInfoData.altItemName);
		await app.pages.renamePage.clickRenameButton();

		await app.pages.renamePage.header.clickLogo();

		await expect(app.pages.homePage.itemName()).toHaveText(jobInfoData.altItemName);
	});

	test("TC_POM_10.001.01 | Verify visibility of Manage Jenkins option", async ({ app }: { app: App }) => {
		await expect(app.pages.homePage.header.manageJenkinsActionLink()).toBeVisible();
		await expect(app.pages.homePage.header.manageJenkinsIcon()).toBeVisible();
	});

	const itemOfTypeFreestyleProject = ItemTypeByName.FreestyleProject;
	test.describe(`Home Page Tests - ${itemOfTypeFreestyleProject}`, () => {
		const itemName = jobInfoData.itemName + " " + itemOfTypeFreestyleProject;

		test.beforeEach("${itemTypeFreestyleProject} is created`", async ({ app }: { app: App }) => {
			const itemType = ItemType.FreestyleProject;
			await app.flows.createItemFlow.createItem(
				SourceLink.NewItemLink,
				itemName,
				itemType
			);
			await app.configurePageFor(itemType).header.clickLogo();
		});

		test(`TC_02.001.01 | Verify dropdown configure option for ${itemOfTypeFreestyleProject}`,
			async ({ app }: { app: App }) => {
				const menuList = await app.pages.homePage.getDropdownMenuList(itemName);
				expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
			});
	});

	const itemOfTypePipeline = ItemTypeByName.Pipeline
	test.describe(`Home Page Tests - ${itemOfTypePipeline}`, () => {
		const itemName = jobInfoData.itemName + " " + itemOfTypePipeline;

		test.beforeEach("${itemTypeFreestyleProject} is created`", async ({ app }: { app: App }) => {
			const itemType = ItemType.Pipeline;
			await app.flows.createItemFlow.createItem(
				SourceLink.NewItemLink,
				itemName,
				itemType
			);
			await app.configurePageFor(itemType).header.clickLogo();
		});

		test(`TC_03.001.01 | Verify dropdown configure option for ${itemOfTypePipeline}`,
			async ({ app }: { app: App }) => {
				const menuList = await app.pages.homePage.getDropdownMenuList(itemName);
				expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
			});
	});
});

test.describe("Home Page Accessibility Tests", { tag: "@a11y" }, () => {
	test("acc1", async ({ app }: { app: App }) => {
		const violations = await app.accessibility.checkPageAccessibility();

		expect(violations).toEqual([]);
	});

	// ошибок не больше чем 10 (например) --> обычно плохо
	test("acc2", async ({ app }: { app: App }) => {
		const violations = await app.accessibility.checkPageAccessibility();

		expect(violations.length).toBeLessThan(10);
	});

	// фильтруем только важные ошибки
	test("acc3", async ({ app }: { app: App }) => {
		const violations = await app.accessibility.checkPageAccessibility();

		const highImpactViolations = violations.filter(
			(v) => v.impact === "critical" || v.impact === "serious"
		);

		expect(highImpactViolations).toEqual([]);
	});

	// фокусируемся на одну ошибку, например alt tag на картинке.
	test("acc4", async ({ app }: { app: App }) => {
		const violations = await app.accessibility.checkPageAccessibility();

		const altTextFails = violations.filter((v) => v.id == "image-alt");

		expect(altTextFails).toEqual([]);
	});
});
