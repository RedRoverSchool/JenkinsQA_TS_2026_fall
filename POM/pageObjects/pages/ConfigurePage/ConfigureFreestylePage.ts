import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
    buildStepsSection = () => this.page.locator(".jenkins-section").filter({ hasText: "Build Steps" });
}
