import { BasePage } from "../@components";
import type { Page } from "@playwright/test";



export class ConfigurePage<TAfterSave> extends BasePage {
    constructor(page: Page, private readonly getPageAfterSave: () => TAfterSave, ) {
        super(page);
    }

    saveButton = () => this.page.getByRole("button", { name: "Save" });
    descriptionField = () => this.page.locator("textarea[name$='description']");

    async clickSaveButton(): Promise<TAfterSave> {
        await this.saveButton().click();
        return this.getPageAfterSave();                        
    }

    async fillDescriptionField(description: string): Promise<this> {
        await this.descriptionField().fill(description);
        return this;
    }
}
