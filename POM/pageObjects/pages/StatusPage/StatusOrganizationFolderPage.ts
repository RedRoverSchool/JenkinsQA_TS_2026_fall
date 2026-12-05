import { RenameOrganizationFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameOrganizationFolderPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";



type OrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
};
const deleteButton = "clickDelete" + ItemTypeByName.OrganizationFolder + "Button";
export class StatusOrganizationFolderPage extends StatusPage<OrganizationFolderTargets> {
    [deleteButton] = this.clickDeleteButton;
    constructor(page: Page,
        navigation: NavigationCallbacks<OrganizationFolderTargets>,
    ) {
        super(page, navigation, ItemTypeByName.OrganizationFolder);
    };

    // async clickDeleteButton(): Promise<void> {
    //     await this.deleteButton(ItemTypeByName.OrganizationFolder).click();
    // }

}
