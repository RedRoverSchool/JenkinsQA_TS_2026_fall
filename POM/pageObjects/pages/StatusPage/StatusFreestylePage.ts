import { RenameFreestylePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFreestylePage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { ConfigureFreestylePage } from "../ConfigurePage/ConfigureFreestylePage";


export type FreestyleTargets = CommonTargets &{
	sidebarMenuConfigure:ConfigureFreestylePage;
	sidebarMenuRename: RenameFreestylePage;
};
const deleteButton = "clickDelete" + ItemTypeByName.FreestyleProject + "Button";
export class StatusFreestylePage extends StatusPage<FreestyleTargets> {
	[deleteButton] = this.clickDeleteButton;
	constructor(page: Page,
		navigation: NavigationCallbacks<FreestyleTargets>,
	) {
		super(page, navigation, ItemTypeByName.FreestyleProject);
	};

}
