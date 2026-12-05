import { RenameItemPage } from ".";
import { StatusFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusFolderPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";

type RenameFolderTargets = {
    sidebarMenuRename: RenameFolderPage;
    renameItem: StatusFolderPage;
};


export class RenameFolderPage extends RenameItemPage<RenameFolderTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameFolderTargets>,
    ) {
        super(page, navigation, ItemTypeByName.Folder);
    }
}
