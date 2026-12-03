import { RenamePipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenamePipelinePage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";


type PipelineTargets = {
	sidebarMenuRename: RenamePipelinePage;
};

export class StatusPipelinePage extends ItemPage<PipelineTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<PipelineTargets>,
	) {
		super(page, navigation);
	}

}
