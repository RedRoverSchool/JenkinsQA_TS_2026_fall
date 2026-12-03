import { RenameFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFolderPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";


type FolderTargets = {
	sidebarMenuRename: RenameFolderPage;
};

export class StatusFolderPage extends ItemPage<FolderTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<FolderTargets>,
	) {
		super(page, navigation);
	};



}