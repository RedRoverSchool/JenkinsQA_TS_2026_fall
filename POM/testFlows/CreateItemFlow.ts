import type { HomePage } from "@/POM/pageObjects/pages/HomePage";
import type { NewItemPage } from "@/POM/pageObjects/pages/NewItemPage";
import { SourceLink, ItemType, jobInfoData } from "../testData/jobInfoData";

export class CreateItemFlow {
	constructor(
		private readonly homePage: HomePage,
		private readonly newItemPage: NewItemPage
	) {}

	async createItem(
		itemType: ItemType, 
		itemName: string = jobInfoData.timestampItemName(),
		submitByKeyboard: boolean = false,
		sourceLink: SourceLink = SourceLink.NewItemLink
	): Promise<void> {
		if (sourceLink === SourceLink.CreateJobLink) {
			await this.homePage.clickCreateJobLink();
		} else {
			await this.homePage.clickNewItemLink();
		}

		await this.newItemPage.fillItemNameField(itemName);
		await this.newItemPage.selectItemType(itemType);
		if (submitByKeyboard) {
			await this.newItemPage.submitFormByKeyboard();
		} else {
			await this.newItemPage.clickOkButton();
		}
	}
}
