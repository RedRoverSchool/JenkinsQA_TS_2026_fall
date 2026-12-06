import { MultibranchPipelineTargets, StatusMultibranchPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusMultibranchPipelinePage";
import { RenameItemPage } from ".";

import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";

type RenameMultibranchPipelineTargets = MultibranchPipelineTargets &{
    sidebarMenuRename: RenameMultibranchPipelinePage;
    renameItem: StatusMultibranchPipelinePage;
};


export class RenameMultibranchPipelinePage extends RenameItemPage<RenameMultibranchPipelineTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameMultibranchPipelineTargets>,
    ) {
        super(page, navigation, ItemTypeByName.MultibranchPipeline);
    }
}
