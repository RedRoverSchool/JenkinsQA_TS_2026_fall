import { BasePage } from "./@components";

export class MultibranchPipelinePage extends BasePage {    
    renameButton = () => this.page.getByRole("link", { name: "Rename" });
    errorMessage = () => this.page.getByText("No name is specified");	
    

    async clickRenameButton(): Promise<void> {
        await this.renameButton().click();
    }    
}
