import { RenameOrganizationFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameOrganizationFolderPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from "./ItemPage";



type OrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
};

export class OrganizationFolderPage extends ItemPage<OrganizationFolderTargets> {
    constructor(page: Page,
        navigation: NavigationCallbacks<OrganizationFolderTargets>,
    ) {
        super(page, navigation);
    };

}
