import { RenameFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFolderPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";


type FolderTargets = {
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

	// async clickDeleteButton(): Promise<void> {
	// 	await this.deleteButton(ItemTypeByName.Folder).click();
	// }
}
