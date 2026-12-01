import { RenamePipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenamePipelinePage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";


type PipelineTargets = {
	sidebarMenuRename: RenamePipelinePage;
};

export class PipelinePage extends ItemPage<PipelineTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<PipelineTargets>,
	) {
		super(page, navigation);
	}

}
