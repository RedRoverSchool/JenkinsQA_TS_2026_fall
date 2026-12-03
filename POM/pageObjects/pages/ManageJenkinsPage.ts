import { BasePage } from "./@components";

export class ManageJenkinsPage extends BasePage {
    // locators
    systemConfigurationHeading = () => this.page.getByRole("heading", { name: "System Configuration" });
}