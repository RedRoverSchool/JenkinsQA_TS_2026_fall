import type { Locator } from "@playwright/test";
import { BasePage } from "../@components";

export class ConfigurePage extends BasePage {
	saveButton = () => this.page.getByRole("button", { name: "Save" });
	descriptionField = () => this.page.locator("textarea[name$='description']");

    protected section(name: string) {
    return this.page
        .locator(".jenkins-section")
        .filter({ hasText: name });
    }
    
    async clickSaveButton(): Promise<void> {
        await this.saveButton().click();
    }

	async fillDescriptionField(description: string): Promise<this> {
		await this.descriptionField().fill(description);
		return this;
	}

    async checkAllCheckboxes(checkboxes: Locator) : Promise<this> {
       const count = await checkboxes.count();
       for(let i = 0; i < count; i++){
            await this.checkCheckbox(checkboxes.nth(i));
       }

       return this;
    }

    async checkCheckbox(checkbox: Locator): Promise<this>{
        if (!(await checkbox.isChecked())) {
            await checkbox.locator("+label").click();
        } 
        return this;
    }
}
