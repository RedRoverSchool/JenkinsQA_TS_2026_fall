import { faker } from "@faker-js/faker";
import { ItemType } from "@/POM/testData/jobInfoData";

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
	unsafeCharacters: ["/", "!", "%", "$", "&", ";", ":", "@"],
	allUnsafeCharacters: ["/", "\\", "!", "%", "$", "&", ";", ":", "@", "?", "#", "*", "<", ">", "^", "|", "[", "]"],
	ac2Characters: ["/", "!", "%", "$", "&", ";", ":"],
	ac2AcceptedCharacters: [",", "."],
	notAllowedNames: [".", ".."],
	spacesOnlyName: "   ",
	messages: {
		unsafeCharacter: "is an unsafe character",
		notAllowedName: "is not an allowed name",
		emptyName: "This field cannot be empty, please enter a valid name",
		duplicateName: "A job already exists with the name"
	},
	ac4ItemTypes: [ItemType.FreestyleProject, ItemType.Pipeline, ItemType.MultibranchPipeline],
	configureUrlPart: "/configure"
};
