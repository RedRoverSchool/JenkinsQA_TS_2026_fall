import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";
import { RenameMultibranchPipelinePage } from "../RenameItemPage/RenameMultibranchPipelinePage";


type MultibranchPipelineTargets = {
    sidebarMenuRename: RenameMultibranchPipelinePage;
};


export class StatusMultibranchPipelinePage extends ItemPage<MultibranchPipelineTargets> {
    constructor(page: Page,
        navigation: NavigationCallbacks<MultibranchPipelineTargets>,
    ) {
        super(page, navigation);
    };

}