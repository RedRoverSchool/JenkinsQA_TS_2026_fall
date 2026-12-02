import { test, expect, App } from "@/POM/fixtures/baseFixture";

test.describe("US_10.001 | Visibility and clickability on Manage Jenkins", () => {
    test("TC_POM_10.001.02 | Verify redirect to Management page", async ({ app }: { app: App }) => {

    await app.homePage.header.clickManageJenkinsAction();
    await expect(app.manageJenkinsPage.systemConfigurationHeading()).toBeVisible();
    });
});