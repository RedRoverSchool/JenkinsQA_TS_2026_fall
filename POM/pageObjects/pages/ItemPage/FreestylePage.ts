import { ItemPage, NavigationCallbacks } from "./ItemPage";
import { RenameFreestylePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFreestylePage";
import { RenameFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFolderPage";
import { RenamePipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenamePipelinePage";
import { RenameMultibranchPipelinePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultibranchPipelinePage";
import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { RenameOrganizationFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameOrganizationFolderPage";
import { Page } from "@playwright/test";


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