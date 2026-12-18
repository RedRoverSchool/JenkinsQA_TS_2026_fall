import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
	buildStepsSection = () => this.page.locator(".jenkins-section").filter({ hasText: "Build Steps" });
	disableToggle = () => this.page.locator("#enable-disable-project");
	disableToggleLabel = () => this.page.locator('label[for="enable-disable-project"]');

	async clickDisableToggle(): Promise<void> {
		await this.disableToggleLabel().click();
	}
}
