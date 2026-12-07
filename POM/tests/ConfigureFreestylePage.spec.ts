import { test, expect, App } from "@/POM/fixtures/itemCreationFixtures";
import { jobInfoData, ItemType, SourceLink } from "../testData/jobInfoData";

test.describe("Freestyle project: configure page tests", () => {
    test("TC_02.001.03 | Verify the Enabled toggle can be turned off after opening Configure from the dashboard dropdown", async ({
        app,
    }: {
        app: App;
    }) => {
        await test.step("Create a Freestyle project and return to the dashboard", async () => {
            await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.FreestyleProject);
            await app.configureFolderPage.clickSaveButton();
            await app.statusFolderPage.header.clickLogo();
        });
        await test.step("Open Configure from project's dropdown options and turn off the Enabled toggle", async () => {
            await app.homePage.hoverOnItemWithName(jobInfoData.itemName);
            await app.homePage.expandItemDropdownMenu(jobInfoData.itemName);
            await app.homePage.clickConfigureDropdownOption();
            await app.configureFreestylePage.clickDisableToggle();

            await expect(app.configureFreestylePage.disableToggle()).not.toBeChecked();
        });
    });

    test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await expect(app.configureFreestylePage.buildStepsSection()).toBeVisible();
    });
});
