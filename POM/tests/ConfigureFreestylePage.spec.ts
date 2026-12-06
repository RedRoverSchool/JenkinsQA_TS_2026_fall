import { test, expect, type App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Freestyle Project Configuration Page Tests", () => {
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