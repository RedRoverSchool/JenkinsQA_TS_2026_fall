import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { RenameFolderPage } from "../RenameItemPage/RenameFolderPage";
import { ConfigurePage } from "../ConfigurePage";
import { ConfigureFolderPage } from "../ConfigurePage/ConfigureFolderPage";

export type FolderTargets = CommonTargets & {
	sidebarMenuConfigure:ConfigureFolderPage;
	sidebarMenuRename: RenameFolderPage;
};
const deleteButton = "clickDelete" + ItemTypeByName.Folder + "Button";
export class StatusFolderPage extends StatusPage<FolderTargets> {
	
	[deleteButton] = this.clickDeleteButton;

	constructor(page: Page,
		navigation: NavigationCallbacks<FolderTargets>,
		
	) {
		super(page, navigation, ItemTypeByName.Folder);
	};

}


