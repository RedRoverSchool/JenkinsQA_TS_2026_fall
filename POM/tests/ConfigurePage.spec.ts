import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { ItemType, newItemPageData } from "../testData/newItemPageData";
import { configurePageData } from "../testData/configurePageData";
import { homePageData } from "../testData/homePageData";

test.describe("US_01.003 | Duplicate an existing item", () => {
    for (const itemType of newItemPageData.itemTypes) {
        test(`TC_01.003.04 | Verify that description is copied from the source ${itemType}`, async ({
            app,
            createNewItem,
            navigateToHomePageFrom,
        }: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
            const configurePage = await createNewItem(itemType, newItemPageData.sourceItemName);

            await configurePage.fillDescriptionField(configurePageData.description);
            await configurePage.clickSaveButton();
            await navigateToHomePageFrom(configurePage);

            await app.homePage.clickNewItemLink();
            await app.newItemPage.fillItemNameField(newItemPageData.copyItemName);
            await app.newItemPage.clickDuplicateItemOption();
            await app.newItemPage.fillDuplicateItemField(newItemPageData.sourceItemName);
            await app.newItemPage.clickDuplicateItemDropdownOption(newItemPageData.sourceItemName);
            await app.newItemPage.clickOkButton();

            await expect(configurePage.descriptionField()).toHaveValue(configurePageData.description);
        });
    }
});
test.describe("US_02.001 | Enable or disable a project", () => {
    test("TC_02.001.03 | Verify the Enabled toggle can be turned off after opening Configure from the dashboard dropdown", async ({
        app,
        createNewItem,
        navigateToHomePageFrom,
    }: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
        await test.step("Create a Freestyle project and return to the dashboard", async () => {
            const configurePage = await createNewItem(ItemType.FreestyleProject, newItemPageData.itemName);
            await navigateToHomePageFrom(configurePage);
        });
        await test.step("Open the project dropdown and verify its options", async () => {
            await app.homePage.hoverItem(newItemPageData.itemName);

            await app.homePage.clickItemDropdownButton(newItemPageData.itemName);
            await expect(app.homePage.itemDropdown()).toHaveCount(1);

            const dropdownOptions = await app.homePage.getItemDropdownOptions();
            expect(dropdownOptions.map((text) => text.trim()).sort()).toEqual(
                [...Object.values(homePageData.jobPopUpOptions)].sort(),
            );
        });
        await test.step("Open Configure and turn off the Enabled toggle", async () => {
            await app.homePage.clickConfigureDropdownOption();
            await app.configureFreestylePage.clickDisableToggle();

            await expect(app.configureFreestylePage.disableToggle()).not.toBeChecked();
        });
    });
});
