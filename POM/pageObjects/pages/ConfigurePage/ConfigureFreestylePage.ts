import { ConfigurePage } from "./ConfigurePage";

export class ConfigureFreestylePage extends ConfigurePage {
    descriptionField = () => this.page.locator("textarea[name='description']");
    saveButton = () => this.page.getByRole("button", { name: "Save" });

    async fillDescriptionField(projectDescription: string): Promise<this> {
        await this.descriptionField().fill(projectDescription);
        return this;
    }

    async clickSaveButton(): Promise<void> {
        await this.saveButton().click();
    }
}
