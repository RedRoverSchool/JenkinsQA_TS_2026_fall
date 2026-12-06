import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { RenameMultibranchPipelinePage } from "../RenameItemPage/RenameMultibranchPipelinePage";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { ConfigureMultibranchPipelinePage } from "../ConfigurePage/ConfigureMultibranchPipelinePage";


export type MultibranchPipelineTargets = CommonTargets & {
    sidebarMenuConfigure: ConfigureMultibranchPipelinePage;
    sidebarMenuRename: RenameMultibranchPipelinePage;
};

const deleteButton = "clickDelete" + ItemTypeByName.MultibranchPipeline + "Button";
export class StatusMultibranchPipelinePage extends StatusPage<MultibranchPipelineTargets> {
    [deleteButton] = this.clickDeleteButton;
    constructor(page: Page,
        navigation: NavigationCallbacks<MultibranchPipelineTargets>,
    ) {
        super(page, navigation, ItemTypeByName.MultibranchPipeline);
    };

}