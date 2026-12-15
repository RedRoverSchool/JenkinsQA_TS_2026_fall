import type { Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

export class AccessibilityManager {
	constructor(private readonly page: Page) {}

	async checkPageAccessibility(includeSelector?: string, excludeSelector?: string) {
		const builder = new AxeBuilder({ page: this.page }).withTags(["wcag2a", "wcag2aa"]);

		// include тестирует только этот элемент, пропускает все остальное
		if (includeSelector) {
			builder.include(includeSelector);
		}

		// exclude
		//      если includeSelector существует, тестирует его, но игнорирует excludeSelector внутри
		//      если includeSelector отсутствует, то тестирует всю страницу и игнорирует excludeSelector
		if (excludeSelector) {
			builder.exclude(excludeSelector);
		}

		const result = await builder.analyze();

		return result.violations;
	}
}
