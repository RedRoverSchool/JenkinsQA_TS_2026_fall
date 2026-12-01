import { RenameItemPage } from "./RenameItemPage";
import { MultiConfigurationProjectPage } from "@/POM/pageObjects/pages/ItemPage/MultiConfigurationProjectPage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenameMultiConfigurationTargets = {
    sidebarMenuRename: RenameMultiConfigurationPage;
    renameItem: MultiConfigurationProjectPage;
};


export class RenameMultiConfigurationPage extends RenameItemPage<RenameMultiConfigurationTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameMultiConfigurationTargets>,
    ) {
        super(page, navigation);
    }
}

