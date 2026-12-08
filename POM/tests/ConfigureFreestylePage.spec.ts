import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { configureFreestylePageData } from "@/POM/testData/configureFreestylePageData";

test.describe("Configure Freestyle Project Page Tests", () => {
    test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await expect(app.configureFreestylePage.buildStepsSection()).toBeVisible();
    });

    test("TC_02.006.02 | Verify build step dropdown options", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await app.configureFreestylePage.clickAddBuildStepButton();
        await expect(app.configureFreestylePage.buildStepDropdownOptions()).toHaveText(configureFreestylePageData.buildStepsDropdownOptions);
    });

    test("TC_02.008.01 | Verify Save button is visible and active", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        const saveButton = app.configureFreestylePage.saveButton();

        await expect(saveButton).toBeVisible();
        await expect(saveButton).toBeEnabled();
    });
});
