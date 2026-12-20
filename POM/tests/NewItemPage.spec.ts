import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { newItemPageData } from "@/POM/testData/newItemPageData";

test.describe("New Item Page Tests", () => {
	for (const symbol of newItemPageData.unsafeCharacters) {
		test(`TC_01.001.17 | Verify validation message for unsafe character "${symbol}"`, async ({
			app
		}: {
			app: App;
		}) => {
			await app.flows.createItemFlow.fillItemName(SourceLink.NewItemLink, symbol);

			await expect(app.pages.newItemPage.validationMessage()).toContainText("is an unsafe character");
		});
	}

	test("TC_01.001.28 | Verify New Item page opens with name field, item types and disabled OK button", async ({
		app
	}: {
		app: App;
	}) => {
		await app.pages.homePage.clickNewItemLink();

		await expect(app.pages.newItemPage.itemNameField()).toBeVisible();
		await expect(app.pages.newItemPage.freestyleProjectType()).toBeVisible();
		await expect(app.pages.newItemPage.pipelineType()).toBeVisible();
		await expect(app.pages.newItemPage.okButton()).toBeDisabled();
	});

	test("TC_01.001.29 | Verify AC-2 warning and disabled OK button for listed special characters", async ({
		app
	}: {
		app: App;
	}) => {
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		for (const symbol of newItemPageData.ac2Characters) {
			await app.pages.newItemPage.fillItemNameField(`a${symbol}b`);

			await expect(app.pages.newItemPage.validationMessage(), `character "${symbol}"`).toBeVisible();
			await expect(app.pages.newItemPage.okButton(), `character "${symbol}"`).toBeDisabled();
		}
	});

	test("TC_01.001.30 | Verify AC-2 OK button is disabled for an untouched empty name", async ({ app }: { app: App }) => {
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		await expect(app.pages.newItemPage.okButton()).toBeDisabled();
	});

	test("TC_01.001.31 | Verify AC-6 every unsafe character shows warning and disables OK button", async ({
		app
	}: {
		app: App;
	}) => {
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		for (const symbol of newItemPageData.allUnsafeCharacters) {
			await app.pages.newItemPage.fillItemNameField(`a${symbol}b`);

			await expect(app.pages.newItemPage.validationMessage(), `character "${symbol}"`).toContainText(
				`‘${symbol}’ ${newItemPageData.messages.unsafeCharacter}`
			);
			await expect(app.pages.newItemPage.okButton(), `character "${symbol}"`).toBeDisabled();
		}
	});

	test("TC_01.001.32 | Verify duplicate name shows warning and disables OK button", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.FreestyleProject);
		await app.configurePageFor(ItemType.FreestyleProject).header.clickLogo();

		await app.flows.createItemFlow.fillForm(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.FreestyleProject);

		await expect(app.pages.newItemPage.validationMessage()).toContainText(newItemPageData.messages.duplicateName);
		await expect(app.pages.newItemPage.okButton()).toBeDisabled();
	});

	for (const itemType of newItemPageData.ac4ItemTypes) {
		test(`TC_01.001.33 | Verify creating item of type ${ItemType[itemType]} opens its configuration page`, async ({
			app
		}: {
			app: App;
		}) => {
			await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, itemType);

			expect(app.getCurrentUrl()).toContain(`${jobInfoData.itemName}${newItemPageData.configureUrlPart}`);
		});
	}

	test("TC_01.001.34 | Verify clicking Jenkins icon on configuration page opens Dashboard with the new item", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.FreestyleProject);

		await app.configurePageFor(ItemType.FreestyleProject).header.clickLogo();

		await expect(app.pages.homePage.itemName()).toHaveText(jobInfoData.itemName);
	});

	test("TC_01.001.35 | Verify AC-7 names '.' and '..' show not allowed warning and disable OK button", async ({
		app
	}: {
		app: App;
	}) => {
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		for (const name of newItemPageData.notAllowedNames) {
			await app.pages.newItemPage.fillItemNameField(name);

			await expect(app.pages.newItemPage.validationMessage(), `name "${name}"`).toContainText(
				`“${name}” ${newItemPageData.messages.notAllowedName}`
			);
			await expect(app.pages.newItemPage.okButton(), `name "${name}"`).toBeDisabled();
		}
	});

	test("TC_01.001.36 | Verify AC-8 spaces-only and cleared name show empty name warning and disable OK button", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.fillForm(SourceLink.NewItemLink, newItemPageData.spacesOnlyName, ItemType.FreestyleProject);

		await expect(app.pages.newItemPage.validationMessage()).toContainText(newItemPageData.messages.emptyName);
		await expect(app.pages.newItemPage.okButton()).toBeDisabled();

		await app.pages.newItemPage.fillItemNameField(jobInfoData.itemName);
		await app.pages.newItemPage.fillItemNameField("");

		await expect(app.pages.newItemPage.validationMessage()).toContainText(newItemPageData.messages.emptyName);
		await expect(app.pages.newItemPage.okButton()).toBeDisabled();
	});

	test("TC_01.001.37 | Verify duplicate name differing only in case shows warning and disables OK button", async ({
		app
	}: {
		app: App;
	}) => {
		await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.altItemName, ItemType.FreestyleProject);
		await app.configurePageFor(ItemType.FreestyleProject).header.clickLogo();

		await app.flows.createItemFlow.fillForm(
			SourceLink.NewItemLink,
			jobInfoData.altItemName.toUpperCase(),
			ItemType.FreestyleProject
		);

		await expect(app.pages.newItemPage.validationMessage()).toContainText(
			`${newItemPageData.messages.duplicateName} ‘${jobInfoData.altItemName.toUpperCase()}’`
		);
		await expect(app.pages.newItemPage.okButton()).toBeDisabled();
	});

	test("TC_01.001.38 | Verify OK button is disabled until an item type is selected", async ({ app }: { app: App }) => {
		await app.flows.createItemFlow.fillItemName(SourceLink.NewItemLink, jobInfoData.itemName);

		await expect(app.pages.newItemPage.okButton()).toBeDisabled();

		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		await expect(app.pages.newItemPage.okButton()).toBeEnabled();
	});

	test("TC_01.001.39 | Verify AC-2 warning for ',' and '.' inside the name", async ({ app }: { app: App }) => {
		test.fail(true, "Known deviation D-1: Jenkins accepts ',' and '.' inside a name");
		await app.pages.homePage.clickNewItemLink();
		await app.pages.newItemPage.selectItemType(ItemType.FreestyleProject);

		for (const symbol of newItemPageData.ac2AcceptedCharacters) {
			await app.pages.newItemPage.fillItemNameField(`a${symbol}b`);

			await expect(app.pages.newItemPage.validationMessage(), `character "${symbol}"`).toBeVisible();
			await expect(app.pages.newItemPage.okButton(), `character "${symbol}"`).toBeDisabled();
		}
	});
});
