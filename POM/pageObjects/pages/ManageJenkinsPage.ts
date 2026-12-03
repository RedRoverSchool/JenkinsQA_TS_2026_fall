// import { faker } from "@faker-js/faker";
import { BasePage } from "./@components";
import { ManageJenkinsSettings, getRandomSettingWord } from "../../testData/manageJenkinsPageData";

export class ManageJenkinsPage extends BasePage {
    // locators
    systemConfigurationHeading = () => this.page.getByRole("heading", { name: "System Configuration" });
    searchField = () => this.page.locator("#settings-search-bar");
    searchResultsDropdown = () => this.page.locator(".jenkins-search__results-container");
    noResultsMessage = () => this.page.locator(".jenkins-search__results-item--no-results");

    // getRandomSettingWord(): ManageJenkinsSettings {
    //     return faker.helpers.enumValue(ManageJenkinsSettings);
    // }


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