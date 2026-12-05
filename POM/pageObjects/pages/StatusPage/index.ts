import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { BasePage } from "../@components";
import type { Page } from "@playwright/test";


type SaveTargets = {
	sidebarMenuRename: object;
};

export type RenameTargets = SaveTargets & {
	renameItem: object;
};

export type NavigationCallbacks<TTargets> = {
	[K in keyof TTargets]: () => TTargets[K];
};

export abstract class StatusPage<TTargets extends SaveTargets> extends BasePage {
	readonly deleteButton: ReturnType<Page["getByRole"]>;

	itemName = () => this.page.getByRole("heading", { level: 1 });

	constructor(page: Page, protected readonly navigation: NavigationCallbacks<TTargets>, protected readonly itemType: ItemTypeByName) {
		super(page);
		this.deleteButton = this.page.getByRole("link", { name: this.deleteButtonName });

		const deleteMethodName = `delete${this.itemType}` as keyof this;
		Object.defineProperty(this, deleteMethodName, {
			configurable: true,
			value: this.clickDeleteButton.bind(this),
			writable: true,
		});
	}

	get deleteButtonName(): string {
		return `Delete ${this.itemType}`;
	}

	confirmDeleteButton = () => this.page.getByRole("button", { name: "Yes" });
	configureButton = () => this.page.locator('#side-panel a[href$="/configure"]');
	renameButton = () => this.page.getByRole("link", { name: "Rename" });
	errorMessage = () => this.page.getByText("No name is specified");
	headingByName = (name: string) => this.page.getByRole("heading", { name });

	async clickRenameButton(): Promise<TTargets["sidebarMenuRename"]> {
		await this.renameButton().click();
		return this.navigation.sidebarMenuRename();
	}

	protected async clickDeleteButton(): Promise<void> {
		await this.deleteButton.click();
	}

	async clickConfirmDeleteButton(): Promise<void> {
		await this.confirmDeleteButton().click();
	}

	async clickConfigureButton(): Promise<void> {
		await this.configureButton().click();
	}
}
