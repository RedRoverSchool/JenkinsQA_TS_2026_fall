import { faker } from "@faker-js/faker";
import { BasePage } from "./@components";
import { ManageJenkinsSettings } from "../../testData/manageJenkinsPageData";

export class ManageJenkinsPage extends BasePage {
    // locators
    systemConfigurationHeading = () => this.page.getByRole("heading", { name: "System Configuration" });
    searchField = () => this.page.locator("#settings-search-bar");
    searchResultsDropdown = () => this.page.locator(".jenkins-search__results-container");
    noResultsMessage = () => this.page.locator(".jenkins-search__results-item--no-results");

    getRandomSettingWord(): ManageJenkinsSettings {
        return faker.helpers.enumValue(ManageJenkinsSettings);
    }

    async fillSearchField(setting: ManageJenkinsSettings | string): Promise<void> {
        await this.searchField().fill(setting);
    }

    async fillRandomSettingWord(): Promise<ManageJenkinsSettings> {
        const randomSetting = this.getRandomSettingWord();
        await this.fillSearchField(randomSetting);
        return randomSetting;
    }
}