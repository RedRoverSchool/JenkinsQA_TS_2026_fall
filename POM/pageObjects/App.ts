import { Page } from "@playwright/test";
import { HomePage } from "./pages/HomePage";
import { NewItemPage } from "./pages/NewItemPage";
import { ConfigureFreestylePage } from "./pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "./pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "./pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "./pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "./pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "./pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { FreestylePage } from "@/POM/pageObjects/pages/ItemPage/FreestylePage";
import { FolderPage } from "@/POM/pageObjects/pages/ItemPage/FolderPage";
import { PipelinePage } from "@/POM/pageObjects/pages/ItemPage/PipelinePage";
import { MultibranchPipelinePage } from "@/POM/pageObjects/pages/ItemPage/MultibranchPipelinePage";
import { MultiConfigurationProjectPage } from "@/POM/pageObjects/pages/ItemPage/MultiConfigurationProjectPage";
import { OrganizationFolderPage } from "@/POM/pageObjects/pages/ItemPage/OrganizationFolderPage";
import { RenameFreestylePage } from "./pages/RenameItemPage/RenameFreestylePage";
import { RenameFolderPage } from "./pages/RenameItemPage/RenameFolderPage";
import { RenamePipelinePage } from "./pages/RenameItemPage/RenamePipelinePage";
import { RenameMultibranchPipelinePage } from "./pages/RenameItemPage/RenameMultibranchPipelinePage";
import { RenameMultiConfigurationPage } from "./pages/RenameItemPage/RenameMultiConfigurationProjectPage";
import { RenameOrganizationFolderPage } from "./pages/RenameItemPage/RenameOrganizationFolderPage";
import { ErrorPage } from "./pages/ErrorPage";
import { ManageJenkinsPage } from "./pages/ManageJenkinsPage";

export class App {
	private _homePage: HomePage | null = null;
	private _newItemPage: NewItemPage | null = null;
	private _configureFrestylePage: ConfigureFreestylePage | null = null;
	private _configureMultibranchPipelinePage: ConfigureMultibranchPipelinePage | null = null;
	private _configureMultiConfigurationPage: ConfigureMultiConfigurationPage | null = null;
	private _configureFolderPage: ConfigureFolderPage | null = null;
	private _configurePipelinePage: ConfigurePipelinePage | null = null;
	private _configureOrganizationFolderPage: ConfigureOrganizationFolderPage | null = null;
	private _folderPage: FolderPage | null = null;
	private _freestylePage: FreestylePage | null = null;
	private _multiConfigurationProjectPage: MultiConfigurationProjectPage | null = null;
	private _organizationFolderPage: OrganizationFolderPage | null = null;
	private _multibranchPipelinePage: MultibranchPipelinePage | null = null;
	private _multibranchPipelineRenamePage: RenameMultibranchPipelinePage | null = null;
	private _freestyleRenamePage: RenameFreestylePage | null = null;
	private _folderRenamePage: RenameFolderPage | null = null;
	private _pipelineRenamePage: RenamePipelinePage | null = null;
	private _multiConfigurationRenamePage: RenameMultiConfigurationPage | null = null;
	private _organizationFolderRenamePage: RenameOrganizationFolderPage | null = null;
	private _errorPage: ErrorPage | null = null;
	private _pipelinePage: PipelinePage | null = null;
    private _manageJenkinsPage: ManageJenkinsPage | null = null;

	constructor(private readonly page: Page) { }

	get homePage() {
		return (this._homePage ??= new HomePage(this.page));
	}

	get newItemPage() {
		return (this._newItemPage ??= new NewItemPage(this.page));
	}

	get configureFreestylePage() {
		return (this._configureFrestylePage ??= new ConfigureFreestylePage(this.page, () => this.freestylePage));
	}

	get configureMultibranchPipelinePage() {
		return (this._configureMultibranchPipelinePage ??= new ConfigureMultibranchPipelinePage(this.page, () => this.multibranchPipelinePage));
	}

	get configureMultiConfigurationPage() {
		return (this._configureMultiConfigurationPage ??= new ConfigureMultiConfigurationPage(this.page, () => this.multiConfigurationProjectPage));
	}

	get configureFolderPage() {
		return (this._configureFolderPage ??= new ConfigureFolderPage(this.page, () => this.folderPage));
	}

	get configurePipelinePage() {
		return (this._configurePipelinePage ??= new ConfigurePipelinePage(this.page, () => this.pipelinePage));
	}

	get configureOrganizationFolderPage() {
		return (this._configureOrganizationFolderPage ??= new ConfigureOrganizationFolderPage(this.page, () => this.organizationFolderPage));
	}

	get folderPage() {
		return (this._folderPage ??= new FolderPage(this.page,
			{
				sidebarMenuRename: () => this.folderRenamePage
			})
		);
	}

	get multibranchPipelinePage() {
		return (this._multibranchPipelinePage ??= new MultibranchPipelinePage(this.page,
			{
				sidebarMenuRename: () => this.multibranchPipelineRenamePage
			})
		);
	}

	get multibranchPipelineRenamePage(): RenameMultibranchPipelinePage {
		return (this._multibranchPipelineRenamePage ??= new RenameMultibranchPipelinePage(this.page,
			{
				sidebarMenuRename: () => this.multibranchPipelineRenamePage,
				renameItem: () => this.multibranchPipelinePage
			})
		);
	}

	get freestyleRenamePage(): RenameFreestylePage {
		return (this._freestyleRenamePage ??= new RenameFreestylePage(this.page,
			{
				sidebarMenuRename: () => this.freestyleRenamePage,
				renameItem: () => this.freestylePage
			})
		);
	}

	get folderRenamePage(): RenameFolderPage {
		return (this._folderRenamePage ??= new RenameFolderPage(this.page,
			{
				sidebarMenuRename: () => this.folderRenamePage,
				renameItem: () => this.folderPage
			})
		);
	}

	get pipelineRenamePage(): RenamePipelinePage {
		return (this._pipelineRenamePage ??= new RenamePipelinePage(this.page,
			{
				sidebarMenuRename: () => this.pipelineRenamePage,
				renameItem: () => this.pipelinePage
			})
		);
	}

	get multiConfigurationRenamePage(): RenameMultiConfigurationPage {
		return (this._multiConfigurationRenamePage ??= new RenameMultiConfigurationPage(this.page,
			{
				sidebarMenuRename: () => this.multiConfigurationRenamePage,
				renameItem: () => this.multiConfigurationProjectPage
			})
		);
	}

	get organizationFolderRenamePage(): RenameOrganizationFolderPage {
		return (this._organizationFolderRenamePage ??= new RenameOrganizationFolderPage(this.page,
			{
				sidebarMenuRename: () => this.organizationFolderRenamePage,
				renameItem: () => this.organizationFolderPage
			})
		);
	}

	get errorPage() {
		return (this._errorPage ??= new ErrorPage(this.page));
	}

	get pipelinePage() {
		return (this._pipelinePage ??= new PipelinePage(this.page,
			{
				sidebarMenuRename: () => this.pipelineRenamePage
			})
		);
	}

	get freestylePage() {
		return (this._freestylePage ??= new FreestylePage(this.page,
			{
				sidebarMenuRename: () => this.freestyleRenamePage
			})
		);
	}

	get multiConfigurationProjectPage() {
		return (this._multiConfigurationProjectPage ??= new MultiConfigurationProjectPage(this.page,
			{
				sidebarMenuRename: () => this.multiConfigurationRenamePage
			})
		);
	}

	get organizationFolderPage() {
		return (this._organizationFolderPage ??= new OrganizationFolderPage(this.page,
			{
				sidebarMenuRename: () => this.organizationFolderRenamePage
			})
		);
	}

	get manageJenkinsPage() {
		return (this._manageJenkinsPage ??= new ManageJenkinsPage(this.page));
	}
}
