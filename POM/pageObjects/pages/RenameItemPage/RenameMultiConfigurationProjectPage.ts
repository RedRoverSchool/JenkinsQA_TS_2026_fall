import { RenameItemPage } from ".";
import { StatusMultiConfigurationProjectPage } from "@/POM/pageObjects/pages/StatusPage/StatusMultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";

type RenameMultiConfigurationTargets = {
    sidebarMenuRename: RenameMultiConfigurationPage;
    renameItem: StatusMultiConfigurationProjectPage;
};


export class RenameMultiConfigurationPage extends RenameItemPage<RenameMultiConfigurationTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameMultiConfigurationTargets>,
    ) {
        super(page, navigation, ItemTypeByName.MultiConfigurationProject);
    }
}

