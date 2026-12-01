import { RenameItemPage } from "./RenameItemPage";
import { FreestylePage } from "@/POM/pageObjects/pages/ItemPage/FreestylePage";
import { Page } from "@playwright/test";
import { NavigationCallbacks } from "../ItemPage/ItemPage";

type RenameFreestyleTargets = {
    save: RenameFreestylePage;
    rename: FreestylePage;
};


export class RenameFreestylePage extends RenameItemPage<RenameFreestyleTargets> {
    constructor(
        page: Page,
        navigation: NavigationCallbacks<RenameFreestyleTargets>,
    ) {
        super(page, navigation);
    }
}

