import { ConfigurePage } from "./ConfigurePage";
import { StatusFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusFolderPage";


export class ConfigureFolderPage extends ConfigurePage<StatusFolderPage> {
    displayNameField = () => this.page.locator("input.jenkins-input.validated");
	
	async fillDisplayNameField(displayName: string): Promise<this> {
		await this.displayNameField().fill(displayName);
		return this;
	}

}
