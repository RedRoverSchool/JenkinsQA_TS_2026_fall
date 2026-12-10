import type { Header } from "@/POM/pageObjects/pages/@components/Header";
import type { HomePage } from "@/POM/pageObjects/pages/HomePage";
import type { NewItemPage } from "@/POM/pageObjects/pages/NewItemPage";
import { SourceLink, ItemType } from "../testData/jobInfoData";

export class CreateItemFlow {
	constructor(
		private readonly homePage: HomePage,
		private readonly newItemPage: NewItemPage
	) {}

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

	async createItemAndGetMenuItems(
		sourceLink: SourceLink,
		itemName: string,
		itemType: ItemType,
		configurePageHeader: Header
	): Promise<string[]> {
		await this.createItem(sourceLink, itemName, itemType);

		await configurePageHeader.clickLogo();

		return await this.homePage.getItemMenuItems(itemName);
	}
}
