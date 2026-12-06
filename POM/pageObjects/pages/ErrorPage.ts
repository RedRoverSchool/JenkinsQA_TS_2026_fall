import { BasePage } from "./@components";
import { HomePage } from "./HomePage";

export class ErrorPage extends BasePage<HomePage> {
    errorMessage = () => this.page.getByText("No name is specified");
}
