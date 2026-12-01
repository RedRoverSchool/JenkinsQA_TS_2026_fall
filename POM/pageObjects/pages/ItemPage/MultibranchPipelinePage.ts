import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";
import { RenameMultibranchPipelinePage } from "../RenameItemPage/RenameMultibranchPipelinePage";


type MultibranchPipelineTargets = {
    sidebarMenuRename: RenameMultibranchPipelinePage;
};


export class MultibranchPipelinePage extends ItemPage<MultibranchPipelineTargets> {
    constructor(page: Page,
        navigation: NavigationCallbacks<MultibranchPipelineTargets>,
    ) {
        super(page, navigation);
    };

}