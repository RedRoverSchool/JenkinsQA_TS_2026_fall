import { test as base, NavigationFixtures, App } from "./navigationFixtures"
import { ConfigureFreestylePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFreestylePage";
import { ConfigureFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureFolderPage";
import { ConfigurePipelinePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigurePipelinePage";
import { ConfigureMultibranchPipelinePage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureMultibranchPipelinePage";
import { ConfigureMultiConfigurationPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureMultiConfigurationProjectPage";
import { ConfigureOrganizationFolderPage } from "@/POM/pageObjects/pages/ConfigurePage/ConfigureOrganizationFolderPage";
import { ItemType, newItemPageData } from "../testData/newItemPageData";

type ConfigurePageByItemType = {
  [ItemType.FreestyleProject]: ConfigureFreestylePage;
  [ItemType.Pipeline]: ConfigurePipelinePage;
  [ItemType.MultiConfigurationProject]: ConfigureMultiConfigurationPage;
  [ItemType.Folder]: ConfigureFolderPage;
  [ItemType.MultibranchPipeline]: ConfigureMultibranchPipelinePage;
  [ItemType.OrganizationFolder]: ConfigureOrganizationFolderPage;
};

export interface ItemCreationFixtures {

    createNewItem: <T extends ItemType>(
        itemType: T,
        itemName?: string,
        submitByKeyboard?: boolean
    ) => Promise<ConfigurePageByItemType[T]>;
};

export const test = base.extend<ItemCreationFixtures>({

    createNewItem: async ({ app }: { app: App } & NavigationFixtures & ItemCreationFixtures, use) => {

        const createWithName: ItemCreationFixtures["createNewItem"] = async <T extends ItemType>(
                    itemType: ItemType,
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
                case ItemType.FreestyleProject:
                    return app.configureFreestylePage as ConfigurePageByItemType[T];
                case ItemType.Pipeline:
                    return app.configurePipelinePage as ConfigurePageByItemType[T];
                case ItemType.MultiConfigurationProject:
                    return app.configureMultiConfigurationPage as ConfigurePageByItemType[T];
                case ItemType.Folder:
                    return app.configureFolderPage as ConfigurePageByItemType[T];
                case ItemType.MultibranchPipeline:
                    return app.configureMultibranchPipelinePage as ConfigurePageByItemType[T];
                case ItemType.OrganizationFolder:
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
