import { test, expect, App } from "@/POM/fixtures/baseFixture";
import { SourceLink, ItemType, jobInfoData } from "@/POM/testData/jobInfoData";

test.describe("Configure Freestyle Project Page Tests", () => {
    test("TC_02.006.01 | Verify Build steps section is available", async ({ app }: { app: App }) => {
        await app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            ItemType.FreestyleProject
        );

        await expect(app.configureFreestylePage.buildStepsSection()).toBeVisible();
    });
});
