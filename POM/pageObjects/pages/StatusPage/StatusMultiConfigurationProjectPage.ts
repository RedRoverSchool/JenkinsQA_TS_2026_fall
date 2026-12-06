import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { ConfigureMultiConfigurationPage } from "../ConfigurePage/ConfigureMultiConfigurationProjectPage";


export type MultiConfigurationTargets = CommonTargets &{
	sidebarMenuConfigure:ConfigureMultiConfigurationPage;
	sidebarMenuRename: RenameMultiConfigurationPage;
};
const deleteButton = "clickDelete" + ItemTypeByName.MultiConfigurationProject + "Button";

export class StatusMultiConfigurationProjectPage extends StatusPage<MultiConfigurationTargets> {
	[deleteButton] = this.clickDeleteButton;
	constructor(page: Page,
		navigation: NavigationCallbacks<MultiConfigurationTargets>,
	) {
		super(page, navigation, ItemTypeByName.MultiConfigurationProject);
	};

}