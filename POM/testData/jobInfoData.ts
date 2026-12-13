import { faker } from "@faker-js/faker";

export enum SourceLink {
	NewItemLink,
	CreateJobLink
}

export enum ItemType {
	Pipeline,
	FreestyleProject,
	MultiConfigurationProject,
	Folder,
	MultibranchPipeline,
	OrganizationFolder
}

export const jobInfoData = {
	itemName: faker.word.noun(),
	altItemName: `${faker.word.noun()}-${faker.string.uuid()}`,
	renamedItemName: faker.word.noun(),
	sourceItemName: `source-${faker.word.noun()}`,
	copyItemName: `copy-${faker.word.noun()}`,
	nonExistingItemName: "non-existing-item",
	description: faker.lorem.sentence(),
	itemTypes: [
		ItemType.FreestyleProject,
		ItemType.Pipeline,
		ItemType.MultiConfigurationProject,
		ItemType.Folder,
		ItemType.MultibranchPipeline,
		ItemType.OrganizationFolder
	],
	itemDisplayName: "TestDisplayName"
};
