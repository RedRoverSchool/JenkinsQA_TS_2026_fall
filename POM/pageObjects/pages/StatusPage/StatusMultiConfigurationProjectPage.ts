import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";


type MultiConfigurationTargets = {
	sidebarMenuRename: RenameMultiConfigurationPage;
};

export class StatusMultiConfigurationProjectPage extends ItemPage<MultiConfigurationTargets> {
	constructor(page: Page,
		navigation: NavigationCallbacks<MultiConfigurationTargets>,
	) {
		super(page, navigation);
	};

}