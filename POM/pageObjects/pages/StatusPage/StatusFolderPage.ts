import { StatusPage } from "../StatusPage";

export class StatusFolderPage extends StatusPage {
	headingByName = (name: string) => this.page.getByRole("heading", { name });
	pageHeading = () => this.page.locator("h1");
	deleteFolderButton = () => this.page.getByRole("link", { name: "Delete Folder" });
	confirmDeleteButton = () => this.page.getByRole("button", { name: "Yes" });

	async clickDeleteFolderButton(): Promise<void> {
		await this.deleteFolderButton().click();
	}

	async clickConfirmDeleteButton(): Promise<void> {
		await this.confirmDeleteButton().click();
	}
}
