import { RenameItemPage } from "./RenameItemPage";
import { MultibranchPipelinePage } from "@/POM/pageObjects/pages/ItemPage/MultibranchPipelinePage";

import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenameMultibranchPipelineTargets = {
    sidebarMenuRename: RenameMultibranchPipelinePage;
    renameItem: MultibranchPipelinePage;
};


export class RenameMultibranchPipelinePage extends RenameItemPage<RenameMultibranchPipelineTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameMultibranchPipelineTargets>,
    ) {
        super(page, navigation);
    }
}
