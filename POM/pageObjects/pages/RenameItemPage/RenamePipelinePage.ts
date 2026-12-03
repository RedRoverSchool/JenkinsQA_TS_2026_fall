import { RenameItemPage } from ".";
import { StatusPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusPipelinePage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";

type RenamePipelineTargets = {
    sidebarMenuRename: RenamePipelinePage;
    renameItem: StatusPipelinePage;
};


export class RenamePipelinePage extends RenameItemPage<RenamePipelineTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenamePipelineTargets>,
    ) {
        super(page, navigation);
    }
}
