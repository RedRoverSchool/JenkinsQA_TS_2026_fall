import { Page } from "@playwright/test";
import { ItemType } from "@/POM/testData/jobInfoData";
import type { ConfigurePage } from "@/POM/pageObjects/app/pages/ConfigurePage";
import { PageManager } from "@/POM/pageObjects/app/PageManager";
import { FlowManager } from "@/POM/testFlows/FlowManager";
import { AccessibilityManager } from "@/POM/accessibility/AccessibilityManager";

export class App {
	private _pages: PageManager | null = null;
	private _flowManager: FlowManager | null = null;
	private _accessibilityManager: AccessibilityManager | null = null;

	constructor(private readonly page: Page) {}

	get pages() {
		return (this._pages ??= new PageManager(this.page));
	}

	get flows() {
		return (this._flowManager ??= new FlowManager(this.pages));
	}

	get accessibility() {
		return (this._accessibilityManager ??= new AccessibilityManager(this.page));
	}

	//Общие методы
	getCurrentUrl(): string {
		return this.page.url();
	}

	configurePageFor(itemType: ItemType): ConfigurePage {
		const pages: Record<ItemType, () => ConfigurePage> = {
			[ItemType.FreestyleProject]: () => this.pages.configureFreestylePage,
			[ItemType.Pipeline]: () => this.pages.configurePipelinePage,
			[ItemType.MultiConfigurationProject]: () => this.pages.configureMultiConfigurationPage,
			[ItemType.Folder]: () => this.pages.configureFolderPage,
			[ItemType.MultibranchPipeline]: () => this.pages.configureMultibranchPipelinePage,
			[ItemType.OrganizationFolder]: () => this.pages.configureOrganizationFolderPage
		};
		return pages[itemType]();
	}
}
