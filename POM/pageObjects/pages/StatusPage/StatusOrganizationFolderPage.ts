import { RenameOrganizationFolderPage } from "@/POM/pageObjects/pages/RenameItemPage/RenameOrganizationFolderPage";
import { Page } from "@playwright/test";
import { ItemPage, NavigationCallbacks } from ".";



type OrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
};

export class StatusOrganizationFolderPage extends ItemPage<OrganizationFolderTargets> {
    constructor(page: Page,
        navigation: NavigationCallbacks<OrganizationFolderTargets>,
    ) {
        super(page, navigation);
    };

}
