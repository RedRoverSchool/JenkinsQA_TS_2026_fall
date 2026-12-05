import { RenamePipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenamePipelinePage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";


type PipelineTargets = {
	sidebarMenuRename: RenamePipelinePage;
};
let deleteButton:string;
export class StatusPipelinePage extends StatusPage<PipelineTargets> {


	[deleteButton] = this.clickDeleteButton;

	constructor(page: Page,
		navigation: NavigationCallbacks<PipelineTargets>,
	) {
		super(page, navigation, ItemTypeByName.Pipeline);
		deleteButton = "clickDelete" + ItemTypeByName.Pipeline.replaceAll(" ", "") + "Button";
	}




}
