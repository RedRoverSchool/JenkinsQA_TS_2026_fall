import { test as base, App } from "./baseFixture";
import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";

export interface ItemCreationFixtures {
	dashboardItemType: ItemTypeByName;
	dashboardItemName: string | undefined;
	dashboardItem: {
		type: ItemTypeByName;
		name: string;
	};
}

export const test = base.extend<ItemCreationFixtures>({
	dashboardItemType: [ItemTypeByName.FreestyleProject, { option: true }],
	dashboardItemName: [undefined, { option: true }],
	dashboardItem: async ({ app,  dashboardItemType, dashboardItemName }: 
		{ app: App } & ItemCreationFixtures, use) => {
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
		await use({type:dashboardItemType, name} );
	},
	
});

export const expect = base.expect;
export type { App };
