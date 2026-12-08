import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
    buildStepsSection = () => this.page.locator(".jenkins-section").filter({ hasText: "Build Steps" });
    addBuildStepButton = () => this.page.locator('button[suffix="builder"]');
    buildStepDropdownOptions = () => this.page.locator(".jenkins-dropdown__item");

    async clickAddBuildStepButton(): Promise<this> {
        await this.addBuildStepButton().click();
        return this;
    }
}
