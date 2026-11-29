import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { ItemType, newItemPageData } from "../testData/newItemPageData";

test.describe("US_03.003 | Build Triggers", () => {
    let projectName: string;

    test.beforeEach(async ({ app, createNewItem, navigateToHomePageFrom }: { app: App } & ItemCreationFixtures & NavigationFixtures) => {
        projectName = newItemPageData.timestampItemName();
        
        const configurePage = await createNewItem(ItemType.FreestyleProject, projectName);
        await app.configureFreestylePage.clickSaveButton();

        await navigateToHomePageFrom(configurePage);
    });

    test("TC_03.003.01 | Choose Build after other project", async ({ app, createNewItem }: 
        { app: App } & ItemCreationFixtures ) => {

       await createNewItem(ItemType.Pipeline, newItemPageData.timestampItemName());

       await app.configurePipelinePage.clickTriggersButton();
       await app.configurePipelinePage.clickBuildAfterProjectsCheckbox();
       await app.configurePipelinePage.fillBuildAfterProjectsField(projectName);
       await app.configurePipelinePage.clickSaveButton();

       await app.pipelinePage.clickConfigureButton();
       await app.configurePipelinePage.clickTriggersButton();

       await expect (app.configurePipelinePage.buildAfterProjectsField()).toHaveValue(projectName)
    });
});
