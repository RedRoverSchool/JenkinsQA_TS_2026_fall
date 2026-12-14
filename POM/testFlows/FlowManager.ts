import type { PageManager } from "@/POM/pageObjects/app/PageManager";
import { CreateItemFlow } from "@/POM/testFlows/CreateItemFlow";

export class FlowManager {
	private _createItemFlow: CreateItemFlow | null = null;

	constructor(private readonly pages: PageManager) {}

	get createItemFlow() {
		return (this._createItemFlow ??= new CreateItemFlow(this.pages.homePage, this.pages.newItemPage));
	}
}
