import { test as base, NavigationFixtures, App } from "./navigationFixtures";
import { ConfigurePage } from "@/POM/pageObjects/pages/ConfigurePage";
import { ItemTypeByName, newItemPageData } from "../testData/newItemPageData";

export interface ItemCreationFixtures {
	dashboardItemType: ItemTypeByName;
	dashboardItemName: string | undefined;
	dashboardItem: {
		type: ItemTypeByName;
		name: string;
	};
	createNewItem: (
		itemType: ItemTypeByName,
		itemName?: string,
		submitByKeyboard?: boolean
	) => Promise<ConfigurePage>;
}

export const test = base.extend<ItemCreationFixtures>({
	dashboardItemType: [ItemTypeByName.FreestyleProject, { option: true }],
	dashboardItemName: [undefined, { option: true }],
	dashboardItem: async ({ app, createNewItem, dashboardItemType, dashboardItemName }, use) => {
		const name = dashboardItemName ?? newItemPageData.timestampItemName();
		await app.homePage.clickNewItemLink();
		await app.newItemPage.fillItemNameField(name);
		await app.newItemPage.clickItemType(dashboardItemType);
		await app.newItemPage.clickOkButton();
		

		switch (dashboardItemType) {
			case ItemTypeByName.FreestyleProject:
				app.configureFreestylePage.header.clickLogo();
				break;
			case ItemTypeByName.Pipeline:
				app.configurePipelinePage.header.clickLogo();
				break;
			case ItemTypeByName.MultiConfigurationProject:
				app.configureMultiConfigurationPage.header.clickLogo();
				break;
			case ItemTypeByName.Folder:
				app.configureFolderPage.header.clickLogo();
				break;
			case ItemTypeByName.MultibranchPipeline:
				app.configureMultibranchPipelinePage.header.clickLogo();
				break;
			case ItemTypeByName.OrganizationFolder:
				app.configureOrganizationFolderPage.header.clickLogo();
				break;
			default:
				throw new Error(`Unhandled item type: ${dashboardItemType}`);
		}
		await use({ type: dashboardItemType, name });
	},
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
