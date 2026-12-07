import { expect, App } from "@/POM/fixtures/baseFixture";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { test, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { multibranchPipelinePageData } from "../testData/multibranchPipelineRenamePageData";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Home Page Tests", () => {
	test("TC_01.001.01 | Verify item creation", async ({ app }: { app: App }) => {
		await app.createItemFlow.createItem(
			SourceLink.NewItemLink,
			jobInfoData.itemName,
			ItemType.FreestyleProject
		);

		await app.configureFreestylePage.header.clickLogo();

		await expect(app.homePage.itemName()).toHaveText(jobInfoData.itemName);
	});

	test("TC_01.002.12 | Verify deleting a folder",
		async ({ createNewItem }: ItemCreationFixtures) => {
			await createNewItem(ItemTypeByName.Folder, jobInfoData.itemName).
			then(async (configurePage) => await configurePage.clickSaveButton()).
			then(async (statusPage) => await statusPage.clickDeleteFolderButton()).
			then(async (statusPage) => await statusPage.clickConfirmDeleteButton()).
			then(async (homePage) =>
				await expect(
					homePage.projectStatusItemName().filter({ hasText: jobInfoData.itemName })
				).not.toBeVisible());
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

	
	test(`TC_02.001.01 | Verify dropdown configure option for ${ItemTypeByName.FreestyleProject}`, 
		async ({ app }: { app: App }) => {
			const menuList = await app.getItemMenuListFlow.getMenuList(ItemType.FreestyleProject);
			expect(menuList).toContain(jobInfoData.jobPopupOptions.configure);
	});

	test(`TC_03.001.01 | Verify dropdown configure option for ${ItemTypeByName.Pipeline}`, 
		async ({ app }: { app: App }) => {
			const menuList = await app.getItemMenuListFlow.getMenuList(ItemType.Pipeline);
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

// ------
// все что ниже нужно переделать используя один describe!!!! и убрать циклы и обе фикстуры
// ------

newItemPageData.itemTypes.forEach((itemType: ItemTypeByName) => {
	test.describe(`US_01.001 | Create new ${itemType} item `, () => {
		test(`TC_01.001.01 | Verify  ${itemType} item creation`, async ({
			app,
			createNewItem
		}: { app: App } & ItemCreationFixtures) => {
			const validItemName = newItemPageData.itemName;
			const configurePage = await createNewItem(itemType, validItemName);
			await configurePage.header.clickLogo();

			await expect(app.homePage.projectStatusItemName()).toHaveText(validItemName);
		});

		test(`TC_01.001.03 | Verify ${itemType} item creation`, async ({
			app,
			createNewItem
		}: { app: App } & ItemCreationFixtures) => {
			const configurePage = await createNewItem(itemType);
			await configurePage.header.clickLogo();
			await expect(app.homePage.projectStatusItemName()).toHaveCount(1);
		});
	});

	test.describe(`US_16.001 | Access to the ${itemType} from the Dashboard`, () => {
		test("TC_16.001.01 | Verify few Projects' names are visible on the Dashboard", async ({
			app,
			createNewItem			
		}: { app: App } & ItemCreationFixtures) => {
			const firstItemConfigurePage = await createNewItem(itemType);
			await firstItemConfigurePage.header.clickLogo();
			const secondItemConfigurePage = await createNewItem(itemType);
			await secondItemConfigurePage.header.clickLogo();

			await expect(app.homePage.projectStatusItemName()).toHaveCount(2);
		});
	});

	test.describe(`US_20.001 | Open ${itemType} from Dashboard`, () => {
		test(`TC_POM_20.001.01 | Verify an item of type ${itemType} is listed among existing items on the common Dashboard`, async ({
			app,
			createNewItem
		}: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
			for (const [dashboardItemType, dashboardItemName] of newItemPageData.dashboardItemsNames) {
				const configurePage = await createNewItem(dashboardItemType, dashboardItemName);
				await configurePage.header.clickLogo();
			}

			const uniqueItemName = newItemPageData.timestampItemName();
			const configurePage = await createNewItem(itemType, uniqueItemName);
			await configurePage.header.clickLogo();

			await expect(app.homePage.itemLinkWithName(uniqueItemName)).toHaveCount(1);
			await expect(app.homePage.itemLinkWithName(uniqueItemName)).toHaveText(uniqueItemName);
		});
	});
	//TC_POM_06.002.01, TC_POM_16.010.01
	test.describe(`US_06.002 | ${itemType} Configuration | Rename`, () => {
		test(`TC_POM_06.002.01 | Verify successful rename of ${itemType}`,
			async ({ app, createNewItem }
				: { app: App } & ItemCreationFixtures & NavigationFixtures
			) => {

				const uniqueItemName = newItemPageData.timestampItemName();
				const configurePage = await createNewItem(itemType, uniqueItemName);
				const itemPage = await configurePage.clickSaveButton();
				const renamePage = await itemPage.clickRenameButton();

				await renamePage.fillNewNameField(multibranchPipelinePageData.newName);
				const renamedItemPage = await renamePage.clickRenameItemButton();
				await renamedItemPage.header.clickLogo();
				await expect(app.homePage.projectStatusItemName()).toHaveText(multibranchPipelinePageData.newName);
			});

	});
});

test.describe("US_06.002 | Multibranch-pipeline Configuration | Rename ", () => {
	test("TC_POM_06.002.01 | Verify successful rename of Multibranch Pipeline", async ({
		app,
		createNewItem
	}: { app: App } & ItemCreationFixtures) => {
		const uniqueItemName = newItemPageData.timestampItemName();
		await createNewItem(ItemTypeByName.MultibranchPipeline, uniqueItemName);
		await app.configureMultibranchPipelinePage.clickSaveButton();
		await app.statusMultibranchPipelinePage.clickRenameButton();
		await app.multibranchPipelineRenamePage.fillNewNameField(multibranchPipelinePageData.newName);
		await app.multibranchPipelineRenamePage.clickRenameItemButton();
		await app.multibranchPipelineRenamePage.header.clickLogo();
		await expect(app.homePage.projectStatusItemName()).toHaveText(multibranchPipelinePageData.newName);
	});
});

test.describe("US_10.001 | Visibility and clickability", () => {
	test("TC_POM_10.001.01 | Verify visibility of Manage Jenkins option", async ({ app }: { app: App }) => {
		await expect(app.homePage.header.manageJenkinsActionLink()).toBeVisible();
		await expect(app.homePage.header.manageJenkinsIcon()).toBeVisible();
	});
});
