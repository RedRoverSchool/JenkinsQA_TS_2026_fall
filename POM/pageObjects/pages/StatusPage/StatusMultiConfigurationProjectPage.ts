import { RenameMultiConfigurationPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";


type MultiConfigurationTargets = {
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

	//async clickDeleteButton(): Promise<void> {
	//		await this.deleteButton(ItemTypeByName.MultiConfigurationProject).click();
	//}
}