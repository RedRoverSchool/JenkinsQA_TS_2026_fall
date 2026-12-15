import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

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
		await app.pages.newItemPage.fillItemNameField(jobInfoData.copyItemName);
		await app.pages.newItemPage.clickDuplicateItemOption();
		await app.pages.newItemPage.fillDuplicateItemField(jobInfoData.nonExistingItemName);
		await app.pages.newItemPage.clickOkButton();
		await app.pages.errorPage.header.clickLogo();

		//TODO: в этом тесте ошибка! тест проходит, но путь не правильный!
		// проверить --ui пошагово
		expect(await app.pages.homePage.getItemNames()).not.toContain(jobInfoData.copyItemName);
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
		await app.pages.renamePage.fillNewNameField(jobInfoData.renamedItemName);
		await app.pages.renamePage.clickRenameButton();
		await app.pages.renamePage.header.clickLogo();

		await expect(app.pages.homePage.itemName()).toHaveText(jobInfoData.renamedItemName);
	});

	test("TC_POM_10.001.01 | Verify visibility of Manage Jenkins option", async ({ app }: { app: App }) => {
		await expect(app.pages.homePage.header.manageJenkinsActionLink()).toBeVisible();
		await expect(app.pages.homePage.header.manageJenkinsIcon()).toBeVisible();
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
