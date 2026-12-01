import { BasePage } from "../@components";
import { Page } from "@playwright/test";

//import { ConfigureNavigation } from

type SaveTargets = {
	sidebarMenuRename: object;
};

export type RenameTargets = SaveTargets & {
	renameItem: object;
};

export type NavigationCallbacks<TTargets> = {
	[K in keyof TTargets]: () => TTargets[K];
};

export abstract class ItemPage<TTargets extends SaveTargets> extends BasePage {

	constructor(page: Page, protected readonly navigation: NavigationCallbacks<TTargets>,) {
		super(page);
	}

	deleteButton = () => this.page.getByRole("link", { name: "Delete Folder" });
	confirmDeleteButton = () => this.page.getByRole("button", { name: "Yes" });
	configureButton = () => this.page.locator('#side-panel a[href$="/configure"]');
	renameButton = () => this.page.getByRole("link", { name: "Rename" });
	errorMessage = () => this.page.getByText("No name is specified");
	headingByName = (name: string) => this.page.getByRole("heading", { name });


	async clickRenameButton(): Promise<TTargets["sidebarMenuRename"]> {
		await this.renameButton().click();
		return this.navigation.sidebarMenuRename();
	}

	async clickDeleteButton(): Promise<void> {
		await this.deleteButton().click();
	}

	async clickConfirmDeleteButton(): Promise<void> {
		await this.confirmDeleteButton().click();
	}

	async clickConfigureButton(): Promise<void> {
		await this.configureButton().click();
	}
}
