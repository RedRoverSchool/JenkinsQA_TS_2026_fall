import { Page } from "@playwright/test";
import { IConfigurableItemPages } from "./interfaces/IConfigurableItemPages";
import { CreateItemFlow } from "@/POM/testFlows/CreateItemFlow";
import AxeBuilder from "@axe-core/playwright";
import { ItemType } from "../testData/jobInfoData";
import { HomePage } from "./pages/HomePage";
import { NewItemPage } from "./pages/NewItemPage";
import type { ConfigurePage } from "./pages/ConfigurePage";
import { ConfigureFreestylePage } from "./pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "./pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "./pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "./pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "./pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "./pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { StatusFolderPage } from "./pages/StatusPage/StatusFolderPage";
import { StatusPipelinePage } from "./pages/StatusPage/StatusPipelinePage";
import { ErrorPage } from "./pages/ErrorPage";
import { ManageJenkinsPage } from "./pages/ManageJenkinsPage";
import { AboutJenkinsPage } from "./pages/AboutJenkinsPage";
import { GetItemMenuListFlow } from "../testFlows/GetItemMenuListFlow";
import { MultibranchPipelinePage } from "./pages/MultibranchPipelinePage";
import { MultibranchPipelineRenamePage } from "./pages/MultibranchPipelineRenamePage";


export class App {
	// test flows
	private _createItemFlow: CreateItemFlow | null = null;
	private _getItemMenuListFlow: GetItemMenuListFlow | null = null;

	// page props
	private _homePage: HomePage | null = null;
	private _newItemPage: NewItemPage | null = null;
	private _configureFrestylePage: ConfigureFreestylePage | null = null;
	private _configureMultibranchPipelinePage: ConfigureMultibranchPipelinePage | null = null;
	private _configureMultiConfigurationPage: ConfigureMultiConfigurationPage | null = null;
	private _configureFolderPage: ConfigureFolderPage | null = null;
	private _configurePipelinePage: ConfigurePipelinePage | null = null;
	private _configureOrganizationFolderPage: ConfigureOrganizationFolderPage | null = null;
	private _statusFolderPage: StatusFolderPage | null = null;
	private _statusPipelinePage: StatusPipelinePage | null = null;
	private _multibranchPipelinePage: MultibranchPipelinePage | null = null;
	private _multibranchPipelineRenamePage: MultibranchPipelineRenamePage | null = null;
	private _errorPage: ErrorPage | null = null;
	private _manageJenkinsPage: ManageJenkinsPage | null = null;
	private _aboutJenkinsPage: AboutJenkinsPage | null = null;
	
	itemTypeRelations: IConfigurableItemPages = { 
		[ItemType.FreestyleProject] :	{
			configurePage: () => this.configureFreestylePage,
		},
		[ItemType.Pipeline] :	{
			configurePage: () => this.configurePipelinePage,
		},
		[ItemType.MultiConfigurationProject] :{
			configurePage: () => this.configureMultiConfigurationPage,
		},
		[ItemType.Folder] : {
			configurePage: () => this.configureFolderPage,
		},
		[ItemType.MultibranchPipeline] : {
			configurePage: () => this.configureMultibranchPipelinePage,
		},
		[ItemType.OrganizationFolder] : {
			configurePage: () => this.configureOrganizationFolderPage,
		}
	}
	

	constructor(private readonly page: Page) {

	};

	// test flow getters
	get createItemFlow() {
		return (this._createItemFlow ??= new CreateItemFlow(this.homePage, this.newItemPage, this.itemTypeRelations));
	}

	get GetItemMenuListFlow() {
		return (this._getItemMenuListFlow ??= new GetItemMenuListFlow(this.homePage, this.newItemPage, this.itemTypeRelations));
	}

	// accessibility
	async checkPageAccessibility(includeSelector?: string, excludeSelector?: string) {
		const builder = new AxeBuilder({ page: this.page }).withTags(["wcag2a", "wcag2aa"]);

		// include тестирует только этот элемент, пропускает все остальное
		if (includeSelector) {
			builder.include(includeSelector);
		}

		// exclude
		//      если includeSelector существует, тестирует его, но игнорирует excludeSelector внутри
		//      если includeSelector отсутствует, то тестирует всю страницу и игнорирует excludeSelector
		if (excludeSelector) {
			builder.exclude(excludeSelector);
		}

		const result = await builder.analyze();

		return result.violations;
	}

	// page props getters
	get homePage() {
		return (this._homePage ??= new HomePage(this.page));
	}

	get newItemPage() {
		return (this._newItemPage ??= new NewItemPage(this.page));
	}

	get configureFreestylePage() {
		return (this._configureFrestylePage ??= new ConfigureFreestylePage(this.page));
	}

	get configureMultibranchPipelinePage() {
		return (this._configureMultibranchPipelinePage ??= new ConfigureMultibranchPipelinePage(this.page));
	}

	get configureMultiConfigurationPage() {
		return (this._configureMultiConfigurationPage ??= new ConfigureMultiConfigurationPage(this.page));
	}

	get configureFolderPage() {
		return (this._configureFolderPage ??= new ConfigureFolderPage(this.page));
	}

	get configurePipelinePage() {
		return (this._configurePipelinePage ??= new ConfigurePipelinePage(this.page));
	}

	get configureOrganizationFolderPage() {
		return (this._configureOrganizationFolderPage ??= new ConfigureOrganizationFolderPage(this.page));
	}

	get statusFolderPage() {
		return (this._statusFolderPage ??= new StatusFolderPage(this.page));
	}

	get multibranchPipelinePage() {
		return (this._multibranchPipelinePage ??= new MultibranchPipelinePage(this.page));
	}

	get multibranchPipelineRenamePage() {
		return (this._multibranchPipelineRenamePage ??= new MultibranchPipelineRenamePage(this.page));
	}

	get errorPage() {
		return (this._errorPage ??= new ErrorPage(this.page));
	}

	get statusPipelinePage() {
		return (this._statusPipelinePage ??= new StatusPipelinePage(this.page));
	}

	get manageJenkinsPage() {
		return (this._manageJenkinsPage ??= new ManageJenkinsPage(this.page));
	}

	get aboutJenkinsPage() {
		return (this._aboutJenkinsPage ??= new AboutJenkinsPage(this.page));
	}

	//Общие методы
	getCurrentUrl(): string {
		return this.page.url();
	}

	configurePageFor(itemType: ItemType): ConfigurePage {
		const pages: Record<ItemType, () => ConfigurePage> = {
			[ItemType.FreestyleProject]: () => this.configureFreestylePage,
			[ItemType.Pipeline]: () => this.configurePipelinePage,
			[ItemType.MultiConfigurationProject]: () => this.configureMultiConfigurationPage,
			[ItemType.Folder]: () => this.configureFolderPage,
			[ItemType.MultibranchPipeline]: () => this.configureMultibranchPipelinePage,
			[ItemType.OrganizationFolder]: () => this.configureOrganizationFolderPage
		};
		return pages[itemType]();
	}
}
