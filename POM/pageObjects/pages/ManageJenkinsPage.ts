import { BasePage } from "./@components";
import { ManageJenkinsSettings, getRandomSettingWord } from "../../testData/manageJenkinsPageData";
import { HomePage } from "./HomePage";

export class ManageJenkinsPage extends BasePage<HomePage> {
    // locators
    systemConfigurationHeading = () => this.page.getByRole("heading", { name: "System Configuration" });
    searchField = () => this.page.locator("#settings-search-bar");
    searchResultsDropdown = () => this.page.locator(".jenkins-search__results-container");
    noResultsMessage = () =>
        this.searchResultsDropdown().locator(".jenkins-search__results__no-results-label");

    async fillSearchField(setting: ManageJenkinsSettings | string): Promise<this> {
        await this.searchField().fill(setting);
        return this;
    }

    async fillRandomSettingWord(): Promise<ManageJenkinsSettings> {
        const randomSetting = getRandomSettingWord();
        await this.fillSearchField(randomSetting);
        return randomSetting;
    }
}