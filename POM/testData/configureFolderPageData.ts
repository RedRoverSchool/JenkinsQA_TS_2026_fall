import { faker } from "@faker-js/faker";

export const configureFolderPageData = {
	displayName: "TestdisplayName",
	folderWithDetails: {
		name: `folder-${faker.string.alphanumeric(8)}`,
		displayName: faker.company.name(),
		description: faker.lorem.sentence(),
	},
};
