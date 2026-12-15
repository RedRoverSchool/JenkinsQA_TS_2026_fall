import type { HomePage, NewItemPage } from "@/POM/pageObjects/app/pages";
import { SourceLink, ItemType } from "@/POM/testData/jobInfoData";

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

			
	async duplicateExistedItem(sourceLink: SourceLink, itemName: string, altItemName: string): Promise<void> {
		await this.fillItemName(sourceLink, itemName);
		await this.newItemPage.clickDuplicateItemOption();			
		await this.newItemPage.fillDuplicateItemField(altItemName);
		await this.newItemPage.clickDuplicateItemDropdownOption(altItemName);
		await this.newItemPage.clickOkButton();

	} 	
}
