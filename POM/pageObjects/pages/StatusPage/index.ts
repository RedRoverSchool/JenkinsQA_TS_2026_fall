import { ItemTypeByName } from "@/POM/testData/newItemPageData";
import { BasePage } from "../@components";
import type { Page } from "@playwright/test";
import { HomePage } from "../HomePage";

export type CommonTargets = {
	parrentFolder: HomePage; //dashboard
};

type StatusPageTargets = CommonTargets & {
	sidebarMenuConfigure: object;
	sidebarMenuRename: object;
};

export type RenameTargets = StatusPageTargets & {
	renameItem: object;
};

export type NavigationCallbacks<TTargets> = {
	[K in keyof TTargets]: () => TTargets[K];
};

export abstract class StatusPage<TTargets extends StatusPageTargets> extends BasePage<HomePage> {
	readonly deleteButton: ReturnType<Page["getByRole"]>;

	itemName = () => this.page.getByRole("heading", { level: 1 });

	constructor(page: Page, protected readonly navigation: NavigationCallbacks<TTargets>, protected readonly itemType: ItemTypeByName) {
		super(page, navigation.parrentFolder);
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

	async clickDeleteButton(): Promise<this> {
		await this.deleteButton.click();
		return this;
	}

	async clickConfirmDeleteButton(): Promise<TTargets["parrentFolder"]> {
		await this.confirmDeleteButton().click();
		return this.navigation.parrentFolder();
	}

	async clickConfigureButton(): Promise<TTargets["sidebarMenuConfigure"]> {
		await this.configureButton().click();
		return this.navigation.sidebarMenuConfigure();
	}
}



