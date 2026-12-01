import { test, expect, App, ItemCreationFixtures } from "@/POM/fixtures/itemCreationFixtures";
import { NavigationFixtures } from "@/POM/fixtures/navigationFixtures";
import { ItemType, newItemPageData } from "../testData/newItemPageData";
import { ConfigurePipelinePage } from "../pageObjects/pages/ConfigurePage/ConfigurePipelinePage";
import { configurePipelinePageData } from "../testData/configurePipelinePageData";


test.describe("US_03.003 | Build Triggers", () => {
    test("TC_03.003.01 | Choose Build after other project", async ({ app, createNewItem, navigateToHomePageFrom }: 
        { app: App } & ItemCreationFixtures & NavigationFixtures) => {
        const projectName = newItemPageData.timestampItemName();
        
        const configurePageProject = await createNewItem(ItemType.FreestyleProject, projectName);
        await app.configureFreestylePage.clickSaveButton();
        await navigateToHomePageFrom(configurePageProject);

        const configurePipelinePage = await createNewItem(ItemType.Pipeline) as ConfigurePipelinePage;

        await configurePipelinePage.clickTriggersButton();
        await configurePipelinePage.clickBuildAfterProjectsCheckbox();
        await configurePipelinePage.fillBuildAfterProjectsField(projectName);
        await configurePipelinePage.clickSaveButton();

        await app.pipelinePage.clickConfigureButton();
        await configurePipelinePage.clickTriggersButton();

        await expect (configurePipelinePage.buildAfterProjectsField()).toHaveValue(projectName);
    });

    test("TC_03.003.02 | Verify text in a hint on Build after other project", async ({ app, createNewItem }: 
        { app: App } & ItemCreationFixtures) => {
        const configurePipelinePage = await createNewItem(ItemType.Pipeline) as ConfigurePipelinePage;

        await configurePipelinePage.clickTriggersButton();
        await configurePipelinePage.clickHelpBuildAfterProject();

        await expect (configurePipelinePage.helpFirstParagraphBuidAfterProject()).toHaveText(configurePipelinePageData.textHelpFirstParagraphBuidAfterProject);
    });
});
