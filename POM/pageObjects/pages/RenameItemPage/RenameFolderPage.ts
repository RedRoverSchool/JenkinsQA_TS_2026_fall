import { RenameItemPage } from "./RenameItemPage";
import { FolderPage } from "@/POM/pageObjects/pages/ItemPage/FolderPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenameFolderTargets = {
    sidebarMenuRename: RenameFolderPage;
    renameItem: FolderPage;
};


export class RenameFolderPage extends RenameItemPage<RenameFolderTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameFolderTargets>,
    ) {
        super(page, navigation);
    }
}
