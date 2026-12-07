import { test as base, NavigationFixtures, App } from "./navigationFixtures"
import { ConfigureFreestylePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureOrganizationFolderPage";

import { newItemPageData } from "../testData/newItemPageData";
import { ItemTypeByName } from "../testData/jobInfoData";

type ConfigurePageByItemType = {
  [ItemTypeByName.FreestyleProject]: ConfigureFreestylePage;
  [ItemTypeByName.Pipeline]: ConfigurePipelinePage;
  [ItemTypeByName.MultiConfigurationProject]: ConfigureMultiConfigurationPage;
  [ItemTypeByName.Folder]: ConfigureFolderPage;
  [ItemTypeByName.MultibranchPipeline]: ConfigureMultibranchPipelinePage;
  [ItemTypeByName.OrganizationFolder]: ConfigureOrganizationFolderPage;
};

export interface ItemCreationFixtures {

    createNewItem: <T extends ItemTypeByName>(
        itemType: T,
        itemName?: string,
        submitByKeyboard?: boolean
    ) => Promise<ConfigurePageByItemType[T]>;
};

export const test = base.extend<ItemCreationFixtures>({
	createNewItem: async ({ app }: { app: App } & NavigationFixtures & ItemCreationFixtures, use) => {
        const createWithName: ItemCreationFixtures["createNewItem"] = async <T extends ItemTypeByName>(
                    itemType: ItemTypeByName,
                    itemName: string = newItemPageData.timestampItemName(), 
                    submitByKeyboard = false) => 
        {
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
                    return app.configureFreestylePage as ConfigurePageByItemType[T];
                case ItemTypeByName.Pipeline:
                    return app.configurePipelinePage as ConfigurePageByItemType[T];
                case ItemTypeByName.MultiConfigurationProject:
                    return app.configureMultiConfigurationPage as ConfigurePageByItemType[T];
                case ItemTypeByName.Folder:
                    return app.configureFolderPage as ConfigurePageByItemType[T];
                case ItemTypeByName.MultibranchPipeline:
                    return app.configureMultibranchPipelinePage as ConfigurePageByItemType[T];
                case ItemTypeByName.OrganizationFolder:
                    return app.configureOrganizationFolderPage as ConfigurePageByItemType[T];
                default:
                    throw new Error(`Unhandled item type: ${itemType}`);
            }
        };

        await use(createWithName);
    },

});

export const expect = base.expect;
export type { App };
