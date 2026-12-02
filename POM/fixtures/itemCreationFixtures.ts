import { test as base, NavigationFixtures, App } from "./navigationFixtures";
import { ConfigurePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigurePage";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";

export interface ItemCreationFixtures {
	createNewItem: (
		itemType: ItemTypeByName,
		itemName?: string,
		submitByKeyboard?: boolean
	) => Promise<ConfigurePage>;
}

export const test = base.extend<ItemCreationFixtures>({
	createNewItem: async ({ app }: { app: App } & NavigationFixtures & ItemCreationFixtures, use) => {
		const createWithName: ItemCreationFixtures["createNewItem"] = async (
			itemType: ItemTypeByName,
			itemName: string = newItemPageData.timestampItemName(),
			submitByKeyboard = false
		) => {
			await app.homePage.clickNewItemLink();
			await app.newItemPage.fillItemNameField(itemName);
			await app.newItemPage.clickItemType(itemType);

			if (submitByKeyboard) {
				await app.newItemPage.submitFormByKeyboard();
			} else {
				await app.newItemPage.clickOkButton();
			}

			switch (itemType) {
				case ItemTypeByName.FreestyleProject:
					return app.configureFreestylePage;
				case ItemTypeByName.Pipeline:
					return app.configurePipelinePage;
				case ItemTypeByName.MultiConfigurationProject:
					return app.configureMultiConfigurationPage;
				case ItemTypeByName.Folder:
					return app.configureFolderPage;
				case ItemTypeByName.MultibranchPipeline:
					return app.configureMultibranchPipelinePage;
				case ItemTypeByName.OrganizationFolder:
					return app.configureOrganizationFolderPage;
				default:
					throw new Error(`Unhandled item type: ${itemType}`);
			}
		};

		await use(createWithName);
	}
});

export const expect = base.expect;
export type { App };
