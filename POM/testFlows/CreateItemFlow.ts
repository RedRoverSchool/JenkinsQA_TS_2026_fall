import type { HomePage } from "@/POM/pageObjects/pages/HomePage";
import type { NewItemPage } from "@/POM/pageObjects/pages/NewItemPage";
import { SourceLink, ItemType } from "../testData/jobInfoData";

export class CreateItemFlow {
	constructor(
		private readonly homePage: HomePage,
		private readonly newItemPage: NewItemPage
	) {}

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

			
	async duplicateExistedItem(sourceLink: SourceLink, newItemName: string, sourceItemName: string): Promise<void> {
		await this.fillItemName(sourceLink, newItemName);
		await this.newItemPage.clickDuplicateItemOption();	
		await this.newItemPage.duplicateItemField().fill(sourceItemName);
		await this.newItemPage.clickDuplicateItemDropdownOption(sourceItemName);
		await this.newItemPage.clickOkButton();

	} 	
}
