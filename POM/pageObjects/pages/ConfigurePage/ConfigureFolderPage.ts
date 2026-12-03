import { ConfigurePage } from "./ConfigurePage";

export class ConfigureFolderPage extends ConfigurePage {
    displayNameField = () => this.page.locator('input[name="_.displayNameOrNull"]');
	

	async fillDisplayNameField(displayName: string): Promise<this> {
		await this.displayNameField().fill(displayName);
		return this;
	}


}
