import { RenameOrganizationFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameOrganizationFolderPage";
import { Page } from "@playwright/test";
import { StatusPage, NavigationCallbacks, CommonTargets } from ".";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { ConfigureOrganizationFolderPage } from "../ConfigurePage/ConfigureOrganizationFolderPage";



export type OrganizationFolderTargets = CommonTargets & {
    sidebarMenuConfigure:ConfigureOrganizationFolderPage;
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

}
