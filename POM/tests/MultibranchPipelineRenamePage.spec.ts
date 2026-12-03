import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { ItemType, newItemPageData } from "../testData/newItemPageData";

test.describe("US_06.002 | Multibranch Pipeline Configuration > Rename", () => {
    test("TC_POM_06.002.02 | Verify error when renaming with empty name", 
        async ({ app } : { app: App }) => {
        
        await app.homePage.clickNewItemLink();
        await app.newItemPage.fillItemNameField(newItemPageData.itemName);
        await app.newItemPage.clickItemType(ItemType.MultibranchPipeline);
        await app.newItemPage.clickOkButton();
        await app.configureMultibranchPipelinePage.clickSaveButton();
        await app.statusMultibranchPipelinePage.clickRenameButton();
        await app.multibranchPipelineRenamePage.clearNewNameField();
        const errorMessage = "No name is specified";
        await expect(app.multibranchPipelineRenamePage.errorMessage()).toBeVisible(); 
        await expect(app.multibranchPipelineRenamePage.errorMessage()).toHaveText(errorMessage);
        
    });
});
