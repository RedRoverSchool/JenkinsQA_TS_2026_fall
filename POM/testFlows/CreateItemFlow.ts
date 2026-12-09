import { SourceLink, ItemType } from "../testData/jobInfoData";
import { HomePage } from "../pageObjects/pages/HomePage";
import { NewItemPage } from "../pageObjects/pages/NewItemPage";
import { ConfigureFolderPage } from "../pageObjects/pages/ConfigurePage/ConfigureFolderPage";
import { ConfigureFreestylePage } from "../pageObjects/pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureMultibranchPipelinePage } from "../pageObjects/pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "../pageObjects/pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "../pageObjects/pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { ConfigurePipelinePage } from "../pageObjects/pages/ConfigurePage/ConfigurePipelinePage";
import { IConfigurableItemPages } from "../pageObjects/interfaces/IConfigurableItemPages";
import { BasePage } from "../pageObjects/pages/@components";
import { newItemPageData } from "../testData/newItemPageData";

export class CreateItemFlow {
	constructor(protected readonly homePage:HomePage, protected readonly newItemPage:NewItemPage, 
		protected readonly relatedTo: IConfigurableItemPages) {}

	async createItem(sourceLink: SourceLink, itemName: string, itemType: ItemType): Promise<void> {
		if (sourceLink === SourceLink.CreateJobLink) {
			await this.homePage.clickCreateJobLink();
		} else {
			await this.homePage.clickNewItemLink();
		} 

		await this.newItemPage.fillItemNameField(itemName);
		await this.newItemPage.selectItemType(itemType);
		await this.newItemPage.clickOkButton();
	}

	async createItemOnDashboardFrom(currentPage: BasePage,  itemType: ItemType, itemName?: string): Promise<void> {
		const name = itemName ?? newItemPageData.timestampItemName();
		await currentPage.header.clickLogo();
		await this.createItem(SourceLink.NewItemLink, name, itemType);
		await this.relatedTo[itemType].configurePage().header.clickLogo();
	}
}
