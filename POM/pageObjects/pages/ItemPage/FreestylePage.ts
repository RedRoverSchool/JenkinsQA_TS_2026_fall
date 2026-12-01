import { RenameFreestylePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFreestylePage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";


type FreestyleTargets = {
	sidebarMenuRename: RenameFreestylePage;
};

export class FreestylePage extends ItemPage<FreestyleTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<FreestyleTargets>,
	) {
		super(page, navigation);
	};

}