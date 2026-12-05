import { RenameItemPage } from ".";
import { StatusOrganizationFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusOrganizationFolderPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";
import { it } from "node:test";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";

type RenameOrganizationFolderTargets = {
    sidebarMenuRename: RenameOrganizationFolderPage;
    renameItem: StatusOrganizationFolderPage;
};


export class RenameOrganizationFolderPage extends RenameItemPage<RenameOrganizationFolderTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameOrganizationFolderTargets>,
    ) {
        super(page, navigation, ItemTypeByName.OrganizationFolder);
    }
}

