import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";
import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";

test.describe("New Item Page Tests", () => {
	for (const symbol of newItemPageData.unsafeCharacters) {
		test(`TC_01.001.17 | Verify validation message for unsafe character "${symbol}"`, async ({
			app,
			createNewItem
		}: { app: App } & ItemCreationFixtures) => {
			await createNewItem(ItemTypeByName.FreestyleProject, symbol, true);
			await expect(app.newItemPage.validationMessage()).toContainText("is an unsafe character");
		});
	}
});
