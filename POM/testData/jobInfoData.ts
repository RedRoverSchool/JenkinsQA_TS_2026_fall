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

export enum ItemTypeByName {
	FreestyleProject = "Freestyle project",
	Pipeline = "Pipeline",
	MultiConfigurationProject = "Multi-configuration project",
	Folder = "Folder",
	MultibranchPipeline = "Multibranch Pipeline",
	OrganizationFolder = "Organization Folder"
}

export const jobInfoData = {
	itemName: faker.word.noun(),
	jobPopupOptions: {
        changes: "Changes",
        workspace: "Workspace",
        buildNow: "Build Now",
        deleteProject: "Delete Project",
        configure: "Configure",
        rename: "Rename"
    },
	itemTypes: [
		ItemType.FreestyleProject,
		ItemType.Pipeline,
		ItemType.MultiConfigurationProject,
		ItemType.Folder,
		ItemType.MultibranchPipeline,
		ItemType.OrganizationFolder
	],
	itemTypeNames: {
		[ItemType.FreestyleProject]: ItemTypeByName.FreestyleProject,
		[ItemType.Pipeline]: ItemTypeByName.Pipeline,
		[ItemType.MultiConfigurationProject]: ItemTypeByName.MultiConfigurationProject,
		[ItemType.Folder]: ItemTypeByName.Folder,
		[ItemType.MultibranchPipeline]: ItemTypeByName.MultibranchPipeline,
		[ItemType.OrganizationFolder]: ItemTypeByName.OrganizationFolder,
	},
	sourceItemName: `source-${faker.word.noun()}`,
	copyItemName: `copy-${faker.word.noun()}`,
	nonExistingItemName: "non-existing-item",
	description: faker.lorem.sentence(),
};

