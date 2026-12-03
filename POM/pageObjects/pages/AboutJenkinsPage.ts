import { BasePage } from "./@components";

export class AboutJenkinsPage extends BasePage {
    async getUrlAboutPage(): Promise<string> {
        return this.page.url();
    }
}
