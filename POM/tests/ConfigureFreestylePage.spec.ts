import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";
import { freestyleConfigEnv } from "../testData/configureFreestylePageData";

test.describe("Configure Freestyle Project Page Tests", () => {
    test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await expect(app.configureFreestylePage.buildStepsSection()).toBeVisible();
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

 test("TC_02.005.01 | 'Environment' section is available with options", async ({app}: {app : App}) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await app.configureFreestylePage.environmentMenuButton().click();
        await expect (app.configureFreestylePage.environmentSection()).toBeVisible();

        const envOptions = await app.configureFreestylePage.environmentOptions().allInnerTexts();   
        console.log("envOptions: ", envOptions);
        expect(envOptions).toEqual(Object.values(freestyleConfigEnv.envOptions));
    });
});
