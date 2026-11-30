import { BasePage } from "./@components";

export class FreestyleProjectStatusPage extends BasePage {
    freestyleProjectDescription = () => this.page.locator("#description-content");
}
