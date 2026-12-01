import { ConfigurePage } from "./ConfigurePage";
import { FolderPage } from "@/POM/pageObjects/pages/ItemPage/FolderPage";


export class ConfigureFolderPage extends ConfigurePage<FolderPage> {
    displayNameField = () => this.page.locator("input.jenkins-input.validated");
	
	async fillDisplayNameField(displayName: string): Promise<this> {
		await this.displayNameField().fill(displayName);
		return this;
	}

}
