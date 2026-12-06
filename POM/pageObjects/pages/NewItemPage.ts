import { BasePage } from "./@components";
import { ItemTypeByName } from "../../testData/newItemPageData";
import { ItemType } from "@/POM/testData/jobInfoData";
import { HomePage } from "./HomePage";

export class NewItemPage extends BasePage<HomePage> {
	itemNameField = () => this.page.locator("#name");
	validationMessage = () => this.page.locator(".error");

	itemType = (itemType: ItemTypeByName) => this.page.getByText(itemType, { exact: true });

	// item type locators
	pipelineType = () => this.page.locator(".org_jenkinsci_plugins_workflow_job_WorkflowJob");
	freestyleProjectType = () => this.page.locator(".hudson_model_FreeStyleProject");
	multiConfigurationType = () => this.page.locator(".hudson_matrix_MatrixProject");
	folderType = () => this.page.locator(".com_cloudbees_hudson_plugins_folder_Folder");
	multibranchPipelineType = () =>
		this.page.locator(".org_jenkinsci_plugins_workflow_multibranch_WorkflowMultiBranchProject");
	organizationFolderType = () => this.page.locator(".jenkins_branch_OrganizationFolder");

	duplicateItemOption = () => this.page.locator("#duplicate-job");
	duplicateItemField = () => this.page.getByPlaceholder("Type to autocomplete");
	duplicateItemDropdownOption = (itemName: string) =>
		this.page.locator(".jenkins-dropdown__item").filter({ hasText: itemName });

	okButton = () => this.page.locator("#ok-button");

	async fillItemNameField(name: string): Promise<this> {
		await this.itemNameField().fill(name);
		return this;
	}

	async selectItemType(itemType: ItemType): Promise<this> {
		switch (itemType) {
			case ItemType.Pipeline:
				await this.pipelineType().click();
				break;
			case ItemType.FreestyleProject:
				await this.freestyleProjectType().click();
				break;
			case ItemType.MultiConfigurationProject:
				await this.multiConfigurationType().click();
				break;
			case ItemType.Folder:
				await this.folderType().click();
				break;
			case ItemType.MultibranchPipeline:
				await this.multibranchPipelineType().click();
				break;
			case ItemType.OrganizationFolder:
				await this.organizationFolderType().click();
				break;
		}

		return this;
	}

	async clickItemType(itemType: ItemTypeByName): Promise<this> {
		await this.itemType(itemType).click();
		return this;
	}

	async clickFolderType(): Promise<this> {
		await this.folderType().click();
		return this;
	}

	async clickDuplicateItemOption(): Promise<this> {
		await this.duplicateItemOption().click();
		return this;
	}

	async fillDuplicateItemField(itemName: string): Promise<this> {
		await this.duplicateItemField().fill(itemName);
		return this;
	}

	async clickDuplicateItemDropdownOption(itemName: string): Promise<this> {
		await this.duplicateItemDropdownOption(itemName).click();
		return this;
	}

	async clickOkButton(): Promise<void> {
		await this.okButton().click();
	}

	async submitFormByKeyboard(): Promise<void> {
		await this.page.press("#createItem", "Enter");
	}
}
