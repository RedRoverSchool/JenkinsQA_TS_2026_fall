import { BasePage } from "./@components";

export class HomePage extends BasePage {
    // locators
    newItemLink = () => this.page.locator("#side-panel a[href$='newJob']");
    createJobLink = () => this.page.locator(".empty-state-section a[href$='newJob']");
    projectStatusItemName = () => this.page.locator("#projectstatus .jenkins-table__link");
    itemLinkWithName = (itemName: string) =>
        this.page.locator(`#job_${itemName.replaceAll(" ", "%20")} .jenkins-table__link`);
    itemName = () => this.page.locator("#projectstatus .jenkins-table__link");
    itemDropdownButton = (itemName: string) => this.itemLinkWithName(itemName).locator("button");
    itemDropdown = () => this.page.locator(".jenkins-dropdown:visible");
    itemDropdownOptions = () => this.itemDropdown().locator("a, button");
    configureDropdownOption = () => this.itemDropdown().getByRole("link", { name: "Configure", exact: true });

    // actions
    async clickNewItemLink(): Promise<void> {
        await this.newItemLink().click();
    }

    async clickCreateJobLink(): Promise<void> {
        await this.createJobLink().click();
    }

    async clickOnItemTypeWithName(itemName: string): Promise<void> {
        await this.itemLinkWithName(itemName).click();
    }

    async hoverItem(itemName: string): Promise<void> {
        await this.itemLinkWithName(itemName).hover();
    }

    async clickItemDropdownButton(itemName: string): Promise<void> {
        await this.itemDropdownButton(itemName).click();
    }

    async getItemDropdownOptions(): Promise<string[]> {
        return this.itemDropdownOptions().allInnerTexts();
    }

    async clickConfigureDropdownOption(): Promise<void> {
        await this.configureDropdownOption().click();
    }

    async getItemNames(): Promise<string[]> {
        return await this.projectStatusItemName().allInnerTexts();
    }
}
