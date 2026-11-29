import { test, expect, App } from "@/POM/fixtures/itemCreationFixtures";
import { ItemType, newItemPageData } from "../testData/newItemPageData";
import { freestyleProjectStatusPageData } from "../testData/freestyleProjectStatusPageData";
import { freestyleProjectConfigurePageData } from "../testData/freestyleProjectConfigurePageData";

test.describe("US_02.002 | Project Description", () => {
    test("TC_02.002.01 | Verify that description can be added to Freestyle Project", async ({ app }: { app: App }) => {
        await app.homePage.clickNewItemLink();
        await app.newItemPage.fillItemNameField(newItemPageData.itemName);
        await app.newItemPage.clickItemType(ItemType.FreestyleProject);
        await app.newItemPage.clickOkButton();
        await app.configureFreestylePage.fillDescriptionField(freestyleProjectConfigurePageData.projectDescription);
        await app.configureFreestylePage.clickSaveButton();
        await expect(app.freestyleProjectStatusPage.freestyleProjectDescription()).toHaveText(freestyleProjectStatusPageData.projectDescription);
    });
})