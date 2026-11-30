import { ConfigurePage } from "./ConfigurePage";

export class ConfigureFreestylePage extends ConfigurePage {
    disableToggle = () => this.page.locator("#enable-disable-project");
    disableToggleLabel = () => this.page.locator('label[for="enable-disable-project"]');

    async clickDisableToggle(): Promise<void> {
        await this.disableToggleLabel().click();
    }
}
