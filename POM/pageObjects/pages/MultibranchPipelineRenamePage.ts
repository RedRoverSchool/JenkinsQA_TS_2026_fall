import { BasePage } from "./@components";

export class MultibranchPipelineRenamePage extends BasePage {    
    renameButton = () => this.page.getByRole("button", { name: "Rename" });	
    newNameField = () => this.page.locator("input[name='newName']");
    errorMessage = () => this.page.locator(".error");
    

    async clickRenameButton(): Promise<void> {
        await this.renameButton().click();
    }

    async fillNewNameField(newName: string): Promise<this> {
		await this.newNameField().fill(newName);
		return this;
	}  
    
    async clearNewNameField(): Promise<this> {
		await this.newNameField().clear();
        await this.newNameField().blur();  // ← убрать фокус, чтобы сработала валидация
		return this;
	}   
}
