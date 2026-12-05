import { RenameItemPage } from ".";
import { StatusFreestylePage } from "@/POM/pageObjects/pages/StatusPage/StatusFreestylePage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../StatusPage";
import { ItemTypeByName } from "@/POM/testData/newItemPageData";

type RenameFreestyleTargets = {
    sidebarMenuRename: RenameFreestylePage;
    renameItem: StatusFreestylePage;
};


export class RenameFreestylePage extends RenameItemPage<RenameFreestyleTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameFreestyleTargets>,
    ) {
        super(page, navigation,ItemTypeByName.FreestyleProject);
    }
}

