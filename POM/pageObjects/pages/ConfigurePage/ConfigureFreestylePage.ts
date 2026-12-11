import { ConfigurePage } from "./index";

export class ConfigureFreestylePage extends ConfigurePage {
    buildStepsSection = () => this.section("Build Steps");
    environmentSection = () => this.section("Environment");
    environmentOptions = () => this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling .optional-block-control:not(:checked) + label');
    environmentMenuButton = (name: string) => this.page.getByRole("button", { name, exact: true });       
    environmentCheckboxes = () => this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling input[type="checkbox"]');
    environmentCheckboxLabels = () => this.environmentCheckboxes().locator("+label"); //this.environmentSection().locator(':scope > .optionalBlock-container > .help-sibling input[type="checkbox"] + label');

    async clickSideMenuButton(name: string): Promise<this>{
        await this.environmentMenuButton(name).click();
        return this;
    }

    async checkEnvironmentCheckboxes(): Promise<this> {
        const count = await this.environmentCheckboxes().count();
        for (let i = 0; i < count; i++) {
            const checkbox = this.environmentCheckboxes().nth(i);

                if (!(await checkbox.isChecked())) {
                    await this.environmentCheckboxLabels().nth(i).click();
                }
            }
            return this;
    }
}