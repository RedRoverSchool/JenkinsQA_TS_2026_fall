import { SourceLink, ItemType } from "../testData/jobInfoData";
import { HomePage } from "../pageObjects/pages/HomePage";
import { NewItemPage } from "../pageObjects/pages/NewItemPage";

export class CreateItemFlow {
	constructor(protected readonly homePage:HomePage, protected readonly newItemPage:NewItemPage) {}

	async fillItemName(sourceLink: SourceLink, itemName: string): Promise<void> {
		if (sourceLink === SourceLink.CreateJobLink) {
			await this.homePage.clickCreateJobLink();
		} else {
			await this.homePage.clickNewItemLink();
		} 

		await this.newItemPage.fillItemNameField(itemName);
	}

	async fillForm(sourceLink: SourceLink, itemName: string, itemType: ItemType): Promise<void> {
		await this.fillItemName(sourceLink, itemName);
		await this.newItemPage.selectItemType(itemType);
	}

	async createItem(sourceLink: SourceLink, itemName: string, itemType: ItemType): Promise<void> {
		await this.fillForm(sourceLink, itemName, itemType);
		await this.newItemPage.clickOkButton();
	}

}
