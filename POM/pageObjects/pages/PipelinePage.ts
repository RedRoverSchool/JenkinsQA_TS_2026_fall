import { BasePage } from "./@components";

export class PipelinePage extends BasePage {
		
	configureButton = () => this.page.locator('#side-panel a[href$="/configure"]');

	async clickConfigureButton(): Promise<void> {
		await this.configureButton().click();
	}
}
