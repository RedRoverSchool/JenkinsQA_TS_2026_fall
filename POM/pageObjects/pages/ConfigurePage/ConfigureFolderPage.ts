import { StatusFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusFolderPage";
import { ConfigurePage } from "./index";
import { HomePage } from "../HomePage";


export class ConfigureFolderPage extends ConfigurePage<StatusFolderPage, HomePage> {
    displayNameField = () => this.page.locator("input.jenkins-input.validated");
	
	async fillDisplayNameField(displayName: string): Promise<this> {
		await this.displayNameField().first().fill(displayName);
		return this;
	}

}
