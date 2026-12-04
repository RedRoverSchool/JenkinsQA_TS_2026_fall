import { newItemPageData } from "../testData/newItemPageData";
import { ItemType } from "../testData/jobInfoData";
import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { globalSettings } from "../testData/globalData";

test.describe("New Item Page Tests",
	{ tag: globalSettings.tag }, () => {
	for (const symbol of newItemPageData.unsafeCharacters) {
		test(`TC_01.001.17 | Verify validation message for unsafe character "${symbol}"`, 
			
			async ({ app }: { app: App } ) => {
			await test.step("Trying to submit new item form with unsafe character in name", async () => {	
				await app.createItemFlow.createItem(ItemType.FreestyleProject, symbol, true);
				await expect(app.newItemPage.validationMessage()).toContainText("is an unsafe character");
			});
			await test.step("New item with unsafe character is not created", async () => {	
				await app.newItemPage.header.clickLogo();
				await expect(
					app.homePage.projectStatusItemName().filter({ hasText: symbol })
				).not.toBeVisible();
			});
		});
	}
});
