import { Page } from "@playwright/test";
import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { footerPageData } from "@/POM/testData/globalData";

test.describe("US_15.001 | Footer > Jenkins Version", () => {
	
	test("TC_15.001.01 | Verify navigation to About Jenkins", async ({ app, page }: {app: App; page: Page}) => {

			await app.homePage.footer.clickJenkinsVersionButton();
			await app.homePage.footer.clickAboutJenkinsLink();
			await expect(page).toHaveURL(footerPageData.aboutUrlPart);
	});
})