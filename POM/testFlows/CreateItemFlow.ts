import { SourceLink, ItemType } from "../testData/jobInfoData";
import { App } from "../fixtures/itemCreationFixtures";

export class CreateItemFlow {
	constructor(protected readonly app:App) {}

	async createItem(sourceLink: SourceLink, itemName: string, itemType: ItemType): Promise<void> {
		if (sourceLink === SourceLink.CreateJobLink) {
			await this.app.homePage.clickCreateJobLink();
		} else {
			await this.app.homePage.clickNewItemLink();
		}

		await this.app.newItemPage.fillItemNameField(itemName);
		await this.app.newItemPage.selectItemType(itemType);
		await this.app.newItemPage.clickOkButton();
	}
}
