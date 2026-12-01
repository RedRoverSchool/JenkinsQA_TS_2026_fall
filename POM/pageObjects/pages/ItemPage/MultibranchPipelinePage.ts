import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";


type MultibranchPipelineTargets = {
    sidebarMenuRename: RenameMultiConfigurationPage;
};


export class MultibranchPipelinePage extends ItemPage<MultibranchPipelineTargets> {
    constructor(page: Page,
        navigation: NavigationCallbacks<MultibranchPipelineTargets>,
    ) {
        super(page, navigation);
    };

}