import { RenameFreestylePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFreestylePage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";


type FreestyleTargets = {
	sidebarMenuRename: RenameFreestylePage;
};

export class StatusFreestylePage extends ItemPage<FreestyleTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<FreestyleTargets>,
	) {
		super(page, navigation);
	};

}