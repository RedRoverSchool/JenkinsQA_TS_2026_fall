import { Page } from "@playwright/test";
import { CreateItemFlow } from "@/POM/testFlows/CreateItemFlow";
import { HomePage } from "./pages/HomePage";
import { NewItemPage } from "./pages/NewItemPage";
import { ConfigureFreestylePage } from "./pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "./pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "./pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "./pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "./pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "./pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { StatusFolderPage } from "./pages/StatusFolderPage";
import { MultibranchPipelinePage } from "./pages/MultibranchPipelinePage";
import { MultibranchPipelineRenamePage } from "./pages/MultibranchPipelineRenamePage";
import { ErrorPage } from "./pages/ErrorPage";
import { PipelinePage } from "./pages/PipelinePage";
import { ManageJenkinsPage } from "./pages/ManageJenkinsPage";
import { ItemType } from "../testData/jobInfoData"

export class App {
	// test flows
	private _createItemFlow: CreateItemFlow | null = null;

	// page props
	private _homePage: HomePage | null = null;
	private _newItemPage: NewItemPage | null = null;
	private _configureFrestylePage: ConfigureFreestylePage | null = null;
	private _configureMultibranchPipelinePage: ConfigureMultibranchPipelinePage | null = null;
	private _configureMultiConfigurationPage: ConfigureMultiConfigurationPage | null = null;
	private _configureFolderPage: ConfigureFolderPage | null = null;
	private _configurePipelinePage: ConfigurePipelinePage | null = null;
	private _configureOrganizationFolderPage: ConfigureOrganizationFolderPage | null = null;
	private _folderPage: StatusFolderPage | null = null;
	private _multibranchPipelinePage: MultibranchPipelinePage | null = null;
	private _multibranchPipelineRenamePage: MultibranchPipelineRenamePage | null = null;
	private _errorPage: ErrorPage | null = null;
	private _pipelinePage: PipelinePage | null = null;
	private _manageJenkinsPage: ManageJenkinsPage | null = null;

	constructor(private readonly page: Page) { };

	itemTypeRelations = [
		{
			itemType: ItemType.FreestyleProject,
			configurePage: this.configureFreestylePage,
		},
		{
			itemType: ItemType.Pipeline,
			configurePage: this.configurePipelinePage
		},
		{
			itemType: ItemType.MultiConfigurationProject,
			configurePage: this.configureMultiConfigurationPage,
		},
		{
			itemType: ItemType.Folder,
			configurePage: this.configureFolderPage,
		},
		{
			itemType: ItemType.MultibranchPipeline,
			configurePage: this.configureMultibranchPipelinePage,
		},
		{
			itemType: ItemType.OrganizationFolder,
			configurePage: this.configureOrganizationFolderPage,
		}
	];

	// test flow getters
	get createItemFlow() {
		return (this._createItemFlow ??= new CreateItemFlow(this.homePage, this.newItemPage));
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
		return (this._folderPage ??= new StatusFolderPage(this.page));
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

	get pipelinePage() {
		return (this._pipelinePage ??= new PipelinePage(this.page));
	}

	get manageJenkinsPage() {
		return (this._manageJenkinsPage ??= new ManageJenkinsPage(this.page));
	}
}
