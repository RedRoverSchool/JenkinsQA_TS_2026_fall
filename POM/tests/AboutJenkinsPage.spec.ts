import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { footerAboutPageData } from "@/POM/testData/globalData";

test.describe("About Jenkins Page Tests ", () => {
	
	test("TC_15.001.01 | Verify navigation to About Jenkins", async ({ app }: {app: App }) => {

			await app.homePage.footer.clickJenkinsVersionButton();
			await app.homePage.footer.clickAboutJenkinsLink();
			await app.aboutJenkinsPage.verifyUrl(footerAboutPageData.aboutUrlPart);
	});
});
