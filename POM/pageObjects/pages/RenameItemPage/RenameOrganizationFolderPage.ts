import { RenameItemPage } from "./RenameItemPage";
import { OrganizationFolderPage } from "@/POM/pageObjects/pages/ItemPage/OrganizationFolderPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenameOrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
    renameItem: OrganizationFolderPage;
};


export class RenameOrganizationFolderPage extends RenameItemPage<RenameOrganizationFolderTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameOrganizationFolderTargets>,
    ) {
        super(page, navigation);
    }
}

