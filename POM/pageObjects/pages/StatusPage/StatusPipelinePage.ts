import { RenamePipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenamePipelinePage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { ConfigurePipelinePage } from "../ConfigurePage/ConfigurePipelinePage";


export type PipelineTargets = CommonTargets & {
	sidebarMenuConfigure:ConfigurePipelinePage;
	sidebarMenuRename: RenamePipelinePage;
};
const deleteButton = "clickDelete" + ItemTypeByName.Pipeline.replaceAll(" ", "") + "Button";
export class StatusPipelinePage extends StatusPage<PipelineTargets> {


	[deleteButton] = this.clickDeleteButton;

	constructor(page: Page,
		navigation: NavigationCallbacks<PipelineTargets>,
	) {
		super(page, navigation, ItemTypeByName.Pipeline);
		
	}

}
