import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
    buildStepsSection = () => this.section("Build Steps");
    environmentSection = () => this.section("Environment");
    environmentOptions = () => this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling .optional-block-control + label');
    environmentMenuButton = (name: string) => this.page.getByRole("button", { name, exact: true });       
    environmentCheckboxes = () => this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling input[type="checkbox"]');

    async clickSideMenuButton(name: string): Promise<this>{
       await this.environmentMenuButton(name).click();
       return this;
    }
}