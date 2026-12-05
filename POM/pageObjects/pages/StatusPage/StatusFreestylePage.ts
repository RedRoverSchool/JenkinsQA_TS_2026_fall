import { RenameFreestylePage } from "@/POM/pageObjects/pages/RenameItemPage/RenameFreestylePage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";


type FreestyleTargets = {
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

// 	async clickDeleteButton(): Promise<void> {
// 		await this.deleteButton(ItemTypeByName.FreestyleProject).click();
// 	}
}
