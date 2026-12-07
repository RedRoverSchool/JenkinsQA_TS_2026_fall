import { Page } from "@playwright/test";
import { CreateItemFlow } from "@/POM/testFlows/CreateItemFlow";
import { GetItemMenuListFlow } from "@/POM/testFlows/GetItemtMenuListFlow";
import AxeBuilder from "@axe-core/playwright";
import { HomePage } from "./pages/HomePage";
import { NewItemPage } from "./pages/NewItemPage";
import { ConfigureFreestylePage } from "./pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "./pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "./pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "./pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "./pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "./pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { StatusFreestylePage } from "@/POM/pageObjects/pages/StatusPage/StatusFreestylePage";
import { StatusFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusFolderPage";
import { StatusPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusPipelinePage";
import { StatusMultibranchPipelinePage } from "@/POM/pageObjects/pages/StatusPage/StatusMultibranchPipelinePage";
import { StatusMultiConfigurationProjectPage } from "@/POM/pageObjects/pages/StatusPage/StatusMultiConfigurationProjectPage";
import { StatusOrganizationFolderPage } from "@/POM/pageObjects/pages/StatusPage/StatusOrganizationFolderPage";
import { RenameFreestylePage } from "./pages/RenameItemPage/RenameFreestylePage";
import { RenameFolderPage } from "./pages/RenameItemPage/RenameFolderPage";
import { RenamePipelinePage } from "./pages/RenameItemPage/RenamePipelinePage";
import { RenameMultibranchPipelinePage } from "./pages/RenameItemPage/RenameMultibranchPipelinePage";
import { RenameMultiConfigurationPage } from "./pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { RenameOrganizationFolderPage } from "./pages/RenameItemPage/RenameOrganizationFolderPage";
import { ErrorPage } from "./pages/ErrorPage";
import { ManageJenkinsPage } from "./pages/ManageJenkinsPage";
import { ItemType } from "../testData/jobInfoData"
import { AboutJenkinsPage } from "./pages/AboutJenkinsPage";
import { ConfigurePage } from "./pages/ConfigurePage";
import { StatusPage } from "./pages/StatusPage";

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
	private _statusPipelinePage: StatusPipelinePage | null = null;
	private _statusFolderPage: StatusFolderPage | null = null;
	private _statusFreestylePage: StatusFreestylePage | null = null;
	private _statusMultiConfigurationProjectPage: StatusMultiConfigurationProjectPage | null = null;
	private _statusOrganizationFolderPage: StatusOrganizationFolderPage | null = null;
	private _statusMultibranchPipelinePage: StatusMultibranchPipelinePage | null = null;
	private _multibranchPipelineRenamePage: RenameMultibranchPipelinePage | null = null;
	private _freestyleRenamePage: RenameFreestylePage | null = null;
	private _folderRenamePage: RenameFolderPage | null = null;
	private _pipelineRenamePage: RenamePipelinePage | null = null;
	private _multiConfigurationRenamePage: RenameMultiConfigurationPage | null = null;
	private _organizationFolderRenamePage: RenameOrganizationFolderPage | null = null;
	private _errorPage: ErrorPage | null = null;
    private _manageJenkinsPage: ManageJenkinsPage | null = null;
	private _aboutJenkinsPage: AboutJenkinsPage | null = null;
	
	itemTypeRelations: { configurePage: ConfigureFreestylePage 
										| ConfigurePipelinePage 
										| ConfigureMultiConfigurationPage 
										| ConfigureFolderPage 
										| ConfigureMultibranchPipelinePage 
										| ConfigureOrganizationFolderPage }[] = [];
	

	constructor(private readonly page: Page) {
		this.itemTypeRelations[ItemType.FreestyleProject] =	{
			configurePage: this.configureFreestylePage,
		};
		this.itemTypeRelations[ItemType.Pipeline] =	{
			configurePage: this.configurePipelinePage,
		};
		this.itemTypeRelations[ItemType.MultiConfigurationProject] = {
			configurePage: this.configureMultiConfigurationPage,
		};
		this.itemTypeRelations[ItemType.Folder] ={
			configurePage: this.configureFolderPage,
		};
		this.itemTypeRelations[ItemType.MultibranchPipeline] ={
			configurePage: this.configureMultibranchPipelinePage,
		};
		this.itemTypeRelations[ItemType.OrganizationFolder] ={
			configurePage: this.configureOrganizationFolderPage,
		};
	};

	// test flow getters
	get createItemFlow() {
		return (this._createItemFlow ??= new CreateItemFlow(this));
	}

	get getItemMenuListFlow() {
		return (this._getItemMenuListFlow ??= new GetItemMenuListFlow(this));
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
		return (this._homePage ??= new HomePage(this.page, (): HomePage => this.homePage));
	}

	get newItemPage() {
		return (this._newItemPage ??= new NewItemPage(this.page, (): HomePage => this.homePage));
	}

	get configureFreestylePage():ConfigureFreestylePage {
		return (this._configureFrestylePage ??= new ConfigureFreestylePage(this.page, () => this.statusFreestylePage, () => this.homePage));
	}

	get configureMultibranchPipelinePage(): ConfigureMultibranchPipelinePage {
		return (this._configureMultibranchPipelinePage ??= new ConfigureMultibranchPipelinePage(this.page, () => this.statusMultibranchPipelinePage, () => this.homePage));
	}

	get configureMultiConfigurationPage(): ConfigureMultiConfigurationPage {
		return (this._configureMultiConfigurationPage ??= new ConfigureMultiConfigurationPage(this.page, () => this.statusMultiConfigurationProjectPage, () => this.homePage));
	}

	get configureFolderPage(): ConfigureFolderPage {
		return (this._configureFolderPage ??= new ConfigureFolderPage(this.page, () => this.statusFolderPage, () => this.homePage));
	}

	get configurePipelinePage(): ConfigurePipelinePage {
		return (this._configurePipelinePage ??= new ConfigurePipelinePage(this.page, () => this.statusPipelinePage, () => this.homePage));
	}

	get configureOrganizationFolderPage(): ConfigureOrganizationFolderPage {
		return (this._configureOrganizationFolderPage ??= new ConfigureOrganizationFolderPage(this.page, () => this.statusOrganizationFolderPage, () => this.homePage));
	}

	get statusFolderPage() {
		return (this._statusFolderPage ??= new StatusFolderPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureFolderPage,
				sidebarMenuRename: () => this.folderRenamePage
			})
		);
	}

	get statusMultibranchPipelinePage() {
		return (this._statusMultibranchPipelinePage ??= new StatusMultibranchPipelinePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureMultibranchPipelinePage,
				sidebarMenuRename: () => this.multibranchPipelineRenamePage
			})
		);
	}

	get multibranchPipelineRenamePage(): RenameMultibranchPipelinePage {
		return (this._multibranchPipelineRenamePage ??= new RenameMultibranchPipelinePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureMultibranchPipelinePage,
				sidebarMenuRename: () => this.multibranchPipelineRenamePage,
				renameItem: () => this.statusMultibranchPipelinePage
			})
		);
	}

	get freestyleRenamePage(): RenameFreestylePage {
		return (this._freestyleRenamePage ??= new RenameFreestylePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureFreestylePage,
				sidebarMenuRename: () => this.freestyleRenamePage,
				renameItem: () => this.statusFreestylePage
			})
		);
	}

	get folderRenamePage(): RenameFolderPage {
		return (this._folderRenamePage ??= new RenameFolderPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureFolderPage,
				sidebarMenuRename: () => this.folderRenamePage,
				renameItem: () => this.statusFolderPage
			})
		);
	}

	get pipelineRenamePage(): RenamePipelinePage {
		return (this._pipelineRenamePage ??= new RenamePipelinePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configurePipelinePage,
				sidebarMenuRename: () => this.pipelineRenamePage,
				renameItem: () => this.statusPipelinePage
			})
		);
	}

	get multiConfigurationRenamePage(): RenameMultiConfigurationPage {
		return (this._multiConfigurationRenamePage ??= new RenameMultiConfigurationPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureMultiConfigurationPage,
				sidebarMenuRename: () => this.multiConfigurationRenamePage,
				renameItem: () => this.statusMultiConfigurationProjectPage
			})
		);
	}

	get organizationFolderRenamePage(): RenameOrganizationFolderPage {
		return (this._organizationFolderRenamePage ??= new RenameOrganizationFolderPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureOrganizationFolderPage,
				sidebarMenuRename: () => this.organizationFolderRenamePage,
				renameItem: () => this.statusOrganizationFolderPage
			})
		);
	}

	get errorPage() {
		return (this._errorPage ??= new ErrorPage(this.page, () => this.homePage));
	}

	get statusPipelinePage() {
		return (this._statusPipelinePage ??= new StatusPipelinePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configurePipelinePage,
				sidebarMenuRename: () => this.pipelineRenamePage
			})
		);
	}

	get statusFreestylePage() {
		return (this._statusFreestylePage ??= new StatusFreestylePage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureFreestylePage,
				sidebarMenuRename: () => this.freestyleRenamePage
			})
		);
	}

	get statusMultiConfigurationProjectPage() {
		return (this._statusMultiConfigurationProjectPage ??= new StatusMultiConfigurationProjectPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureMultiConfigurationPage,
				sidebarMenuRename: () => this.multiConfigurationRenamePage
			})
		);
	}

	get statusOrganizationFolderPage() {
		return (this._statusOrganizationFolderPage ??= new StatusOrganizationFolderPage(this.page,
			{
				parrentFolder: () => this.homePage,
				sidebarMenuConfigure: () => this.configureOrganizationFolderPage,
				sidebarMenuRename: () => this.organizationFolderRenamePage
			})
		);
	}

	get manageJenkinsPage() {
		return (this._manageJenkinsPage ??= new ManageJenkinsPage(this.page, () => this.homePage));
	}

	get aboutJenkinsPage() {
		return (this._aboutJenkinsPage ??= new AboutJenkinsPage(this.page, () => this.homePage));
	}

	//Общие методы
	getCurrentUrl(): string {
        return this.page.url();
    }
}
