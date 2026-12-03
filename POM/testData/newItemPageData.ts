import { faker } from "@faker-js/faker";

export enum ItemTypeByName {
	FreestyleProject = "Freestyle project",
	Pipeline = "Pipeline",
	MultiConfigurationProject = "Multi-configuration project",
	Folder = "Folder",
	MultibranchPipeline = "Multibranch Pipeline",
	OrganizationFolder = "Organization Folder"
}

export const newItemPageData = {
	itemName: faker.word.noun(),
	sourceItemName: `source-${faker.word.noun()}`,
	copyItemName: `copy-${faker.word.noun()}`,
	nonExistingItemName: "non-existing-item",
	folderName: faker.lorem.word(),
	timestampItemName: () => {
		return `item-${Date.now()}`;
	},
	itemTypes: [
		ItemTypeByName.FreestyleProject,
		ItemTypeByName.Pipeline,
		ItemTypeByName.MultiConfigurationProject,
		ItemTypeByName.Folder,
		ItemTypeByName.MultibranchPipeline,
		ItemTypeByName.OrganizationFolder
	],
	dashboardItemsNames: new Map([
		[ItemTypeByName.FreestyleProject, faker.word.noun()],
		[ItemTypeByName.Pipeline, faker.word.noun()],
		[ItemTypeByName.MultiConfigurationProject, faker.word.noun()],
		[ItemTypeByName.Folder, faker.word.noun()],
		[ItemTypeByName.MultibranchPipeline, faker.word.noun()],
		[ItemTypeByName.OrganizationFolder, faker.word.noun()]
	]),
	unsafeCharacters: ["/", "!", "%", "$", "&", ";", ":", "@"]
};
