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
	sourceItemName: `source-${faker.word.noun()}`,
	copyItemName: `copy-${faker.word.noun()}`,
	nonExistingItemName: "non-existing-item",
	description: faker.lorem.sentence(),
	jobPopupOptions: {
        changes: "Changes",
        workspace: "Workspace",
        buildNow: "Build Now",
        deleteProject: "Delete Project",
        configure: "Configure",
        rename: "Rename"
    },
};
