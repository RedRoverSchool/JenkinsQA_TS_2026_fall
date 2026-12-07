import { HomePage } from "../HomePage";
import { ConfigurePage } from "./index";
import { StatusFreestylePage } from "@/POM/pageObjects/pages/StatusPage/StatusFreestylePage";



export class ConfigureFreestylePage extends ConfigurePage<StatusFreestylePage, HomePage> {
    disableToggle = () => this.page.locator("#enable-disable-project");
    disableToggleLabel = () => this.page.locator('label[for="enable-disable-project"]');
    buildStepsSection = () => this.page.locator(".jenkins-section").filter({ hasText: "Build Steps" });

    async clickDisableToggle(): Promise<this> {
        await this.disableToggleLabel().click();
        return this;
    }
}
