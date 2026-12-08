import { ItemType, jobInfoData, SourceLink } from "../testData/jobInfoData";
import { CreateItemFlow } from "./CreateItemFlow";

export class GetItemMenuListFlow extends CreateItemFlow {

    async getMenuList(itemType: ItemType): Promise<string[]> {
        
        const configurePage = await this.createItem(
            SourceLink.NewItemLink,
            jobInfoData.itemName,
            itemType
        );
        await configurePage.header.clickLogo();
        await this.homePage.hoverOnItemWithName(jobInfoData.itemName);
        await this.homePage.expandItemDropdownMenu(jobInfoData.itemName);

        return await this.homePage.getDropdownMenuList();
    } 
}