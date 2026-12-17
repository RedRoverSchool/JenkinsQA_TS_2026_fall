import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink } from "@/POM/testData/jobInfoData";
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
});
