import { RenameItemPage } from "./RenameItemPage";
import { PipelinePage } from "@/POM/pageObjects/pages/ItemPage/PipelinePage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenamePipelineTargets = {
    sidebarMenuRename: RenamePipelinePage;
    renameItem: PipelinePage;
};


export class RenamePipelinePage extends RenameItemPage<RenamePipelineTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenamePipelineTargets>,
    ) {
        super(page, navigation);
    }
}
