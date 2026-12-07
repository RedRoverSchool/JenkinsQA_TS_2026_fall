import { App } from "../pageObjects/App";
import { ItemType, jobInfoData, SourceLink } from "../testData/jobInfoData";
import { CreateItemFlow } from "./CreateItemFlow";

export class getItemMenuListFlow extends CreateItemFlow {

    async getMenuList(itemType: ItemType): Promise<string[]> {
        
        await this.app.createItemFlow.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            itemType
        );
        await this.app.itemTypeRelations[itemType].configurePage.header.clickLogo();
        await this.app.homePage.hoverOnItemWithName(jobInfoData.itemName);
        await this.app.homePage.expandItemDropdownMenu(jobInfoData.itemName);

        return await this.app.homePage.getDropdownMenuList();
    }
}