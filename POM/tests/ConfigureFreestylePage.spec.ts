import { test, expect } from "@/POM/fixtures/itemCreationFixtures";
import { ItemTypeByName } from "../testData/newItemPageData";

test.describe("Freestyle Project Configuration Page", () => {
    test.only("TC_02.008.01 | Freestyle Project Configuration > Verify Save button is visible and enabled", async ({
        createNewItem}) => {

        const configurePage = await createNewItem(ItemTypeByName.FreestyleProject);
        const saveButton = configurePage.saveButton();

        await expect(saveButton).toBeEnabled();
        await expect(saveButton).toBeVisible();
    });
});
