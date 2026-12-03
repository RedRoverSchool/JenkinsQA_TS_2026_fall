import { BasePage } from "./@components";

export class StatusFolderPage extends BasePage {
	headingByName = (name: string) => this.page.getByRole("heading", { name });
	folderDescription = (description: string) =>
		this.page.getByText(description, { exact: true });
	deleteFolderButton = () => this.page.getByRole("link", { name: "Delete Folder" });
	confirmDeleteButton = () => this.page.getByRole("button", { name: "Yes" });

	async clickDeleteFolderButton(): Promise<void> {
		await this.deleteFolderButton().click();
	}

	async clickConfirmDeleteButton(): Promise<void> {
		await this.confirmDeleteButton().click();
	}
}
