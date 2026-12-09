import { BasePage } from "../pageObjects/pages/@components";
import { ItemType, jobInfoData, SourceLink } from "../testData/jobInfoData";
import { CreateItemFlow } from "./CreateItemFlow";

export class GetItemMenuListFlow extends CreateItemFlow {

    async getMenuListOnDashboardItem(currentPage: BasePage, itemType: ItemType): Promise<string[]> {
        
        await this.createItemOnDashboardFrom(currentPage, itemType, jobInfoData.itemName);
        await this.homePage.hoverOnItemWithName(jobInfoData.itemName);
        await this.homePage.expandItemDropdownMenu(jobInfoData.itemName);

        return await this.homePage.getDropdownMenuList();
    } 
}