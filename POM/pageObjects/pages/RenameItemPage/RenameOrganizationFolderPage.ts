import { RenameItemPage } from ".";
import { StatusOrganizationFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusOrganizationFolderPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";

type RenameOrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
    renameItem: StatusOrganizationFolderPage;
};


export class RenameOrganizationFolderPage extends RenameItemPage<RenameOrganizationFolderTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameOrganizationFolderTargets>,
    ) {
        super(page, navigation);
    }
}

