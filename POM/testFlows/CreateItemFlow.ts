import { SourceLink, ItemType } from "../testData/jobInfoData";
import { HomePage } from "../pageObjects/pages/HomePage";
import { NewItemPage } from "../pageObjects/pages/NewItemPage";

export class CreateItemFlow {
	constructor(protected readonly homePage:HomePage, protected readonly newItemPage:NewItemPage) {}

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

}
