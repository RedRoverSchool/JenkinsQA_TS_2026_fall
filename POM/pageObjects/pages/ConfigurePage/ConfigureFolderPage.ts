import { ConfigurePage } from "./index";

export class ConfigureFolderPage extends ConfigurePage {
	displayNameField = () => {
		return this.page
			.locator(".jenkins-form-item")
			.filter({
				has: this.page.locator(".jenkins-form-label").filter({ hasText: /^Display Name\b/ })
			})
			.locator("input.jenkins-input");
	};

	async fillDisplayNameField(displayName: string): Promise<this> {
		await this.displayNameField().fill(displayName);
		return this;
	}
}
