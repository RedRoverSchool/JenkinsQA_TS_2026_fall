import { RenameFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFolderPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";


type FolderTargets = {
	sidebarMenuRename: RenameFolderPage;
};

export class FolderPage extends ItemPage<FolderTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<FolderTargets>,
	) {
		super(page, navigation);
	};



}