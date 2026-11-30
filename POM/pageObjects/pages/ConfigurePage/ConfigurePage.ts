import { BasePage } from "../@components";

export class ConfigurePage extends BasePage {
    saveButton = () => this.page.getByRole("button", { name: "Save" });
    descriptionField = () => this.page.locator("textarea[name$='description']");
    disableToggle = () => this.page.locator("#enable-disable-project");
    disableToggleLabel = () => this.page.locator('label[for="enable-disable-project"]');

    async clickSaveButton(): Promise<void> {
        await this.saveButton().click();
    }

    async clickDisableToggle(): Promise<void> {
        await this.disableToggleLabel().click();
    }

    async fillDescriptionField(description: string): Promise<this> {
        await this.descriptionField().fill(description);
        return this;
    }
}
