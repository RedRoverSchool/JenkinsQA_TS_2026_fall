import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
    buildStepsSection = () => this.section("Build Steps");
    environmentSection = () => this.section("Environment");
    environmentOptions = () => this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling .optional-block-control:not(:checked) + label');
    environmentMenuButton = () => this.page.getByRole("button", {name : 'Environment'});
}
