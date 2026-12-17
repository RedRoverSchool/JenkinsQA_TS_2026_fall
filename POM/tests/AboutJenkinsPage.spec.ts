import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { urlAboutPageData } from "@/POM/testData/globalData";

test.describe("About Jenkins Page Tests", () => {
	test("TC_15.001.01 | Verify navigation to About Jenkins", async ({ app }: { app: App }) => {
		await app.pages.homePage.footer.clickJenkinsVersionButton();
		await app.pages.homePage.footer.clickAboutJenkinsLink();

		expect(app.getCurrentUrl()).toContain(urlAboutPageData.aboutUrlPart);
	});
});
