import { ItemPage, RenameTargets } from "../ItemPage/ItemPage";
import { Page } from "@playwright/test";

export abstract class RenameItemPage<TTargets extends RenameTargets> extends ItemPage<TTargets> {

    renameItemButton = () => this.page.getByRole("button", { name: "Rename" });
    newNameField = () => this.page.locator("input[name='newName']");
    errorMessage = () => this.page.locator(".error");


    async clickRenameItemButton(): Promise<TTargets["renameItem"]> {
        await this.renameItemButton().click();
        return this.navigation.renameItem();
    }

    async fillNewNameField(newName: string): Promise<this> {
        await this.newNameField().fill(newName);
        return this;
    }

    async clearNewNameField(): Promise<this> {
        await this.newNameField().clear();
        await this.newNameField().blur();  // ← убрать фокус, чтобы сработала валидация
        return this;
    }
}
