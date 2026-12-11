import { Page } from "@/base";
import { test, expect, App } from "@/POM/fixtures/baseFixture";

test.describe("Playground Tests - not real tests", () => {
	test("name of the test", async ({ app }: { app: App }) => {
		// test here
	});

	//
	//

	// --------------
	// serial test
	// --------------

	// test.describe("Item creation flow", () => {
	//     test.describe.configure({ mode: "serial" });

	//     test("1. Create item", async () => {
	//         // test here
	//     });

	//     test("2. Edit created item", async () => {
	//         // test here
	//     });
	// });

	//
	//

	// --------------
	// steps test
	// --------------

	// test("create order and verify it appears in search", async ({ page }: { page: Page }) => {
	// 	// Общий код
	// 	const status: string = "My Status";
	// 	const orederPage: OrderPage = new OrderPage(page);

	//     // step 1
	//     const createdOrderId = await test.step("submit new order and capture id", async () => {
	//         const id = await orederPage.submitNewOrder("laptop");
	//         expect(id).toBeTruthy();
	//         return id;
	//     });

	//     // step 2
	//     await test.step("search for created order", async () => {
	//         await orederPage.searchOrder(createdOrderId);
	//         await expect("locator").toBeVisible();
	//     })
	// });
});

//
//

// --------------------------------------------
// advanced grepping (фильтрация тестов)
// --------------------------------------------

// test.describe("grepping", { tag: "@regression" }, () => {
// 	test("test 1", { tag: ["@billing", "@critical"] }, async ({ app }: { app: App }) => {
// 		// test here
// 	});

// 	test("test 2", { tag: "@smoke"}, async ({ app }: { app: App }) => {
// 		// test here
// 	});

// 	test("test 3", { tag: ["@billing", "@critical", "@slow"] }, async ({ app }: { app: App }) => {
// 		// test here
// 	});
// });

// npx playwright test --grep "@smoke"
// npx playwright test --grep "@smoke | @billing"  (или)
// npx playwright test --grep "(?=.*@billing)(?=.*@critical)"  (и)

// npx playwright test --grep-invert "@slow"

// npx playwright test --grep "(?=.*@billing)(?=.*@critical)" --grep-invert "@slow"

// ^ - начать с
// $ - закончить с

// test("test 3", { tag: ["@auth", "@billing", "@mobile", "@smoke"] }, async ({ app }: { app: App }) => {});

// test("test 3", { tag: ["@auth", "@billing", "@mobile", "@regression", "@slow", "@smoke", "@webhook"] }, async ({ app }: { app: App }) => {});

// npx playwright test --grep "^@auth @billing @mobile @smoke$"

// npx playwright test --grep "@smoke\b"    @smoke   @smoke-fast  @smokeslow

// // playwright.config.ts

// import { defineConfig } from "@playwright/test";

// export default defineConfig({
//     projects: [
//         {
//             name: "smoke",
//             grep: /@smoke/
//         },
//         {
//             name: "smoke-and-slow-but-not-regression",
//             grep: /(?=.*@smoke)(?=.*@slow)/,
//             grepInvert: /@regression/
//         },
//         {
//             name: "not-flaky",
//             grepInvert: /@flaky/
//         }
//     ]
// })

// npx playwright test --project=smoke-and-slow-but-not-regression

// // package.json

// {

// 	"scripts": {
// 		"build": "tsc && tsc-alias",
// 		"test": "npx playwright test",
//         "test:smoke": "npx playwright test --grep \"@smoke\"",
//         "test:regression": "npx playwright test --grep \"@regression\""
// 	},
// }

// npm run test:smoke

// // ci

// on:
//     pull_request:
//         branches: [main]

//     schedule:
//         - cron: "0 2 * * *"

// jobs:
//     test:
//         runs-on: ubuntu-latest
//         steps:
//             - uses: actions/checkout@v4

//             - uses: actions/setup-node@v4
//               with:
//                   node-version: 20

//             - name: Set up Java 25
//               uses: actions/setup-java@v4
//               with:
//                   java-version: "25"
//                   distribution: "temurin"

//             - name: run pr checks
//               if: github.event_name == "pull_request"
//               run: npx playwright test --grep "@smoke"

//             - name: run nightly regression
//               if: github.event_name == "schedule"
//               run: npx playwrgiht test --grep "@regression"

// cron: "0           2                       *                 *         *"

//     minute      hour (24-hour format)     day of month      month    day of week
//     * - any

//
//

// --------------
// chaining
// --------------

// await this.homePage.clickNewItemLink();
// await this.newItemPage.fillItemNameField(itemName);
// await this.newItemPage.selectItemType(itemType);
// await this.newItemPage.clickOkButton();

// await this.homePage
//     .clickNewItemLink()
//     .then(async (o) => await o.fillItemNameField(itemName))
//     .then(async (o) => await o.selectItemType(itemType))
//     .then(async (o) => await o.clickOkButton())

//
//

// -----------------------
// accessibility testing
// -----------------------

// WCAG (Web Content Accessibility Guidelines)

/*

A  wcag2.0  2.1  2.2
AA
AAA


wcag2a, wcag2aa, wcag21a, wcag21aa

*/

// axe-core/playwright

// npm install

// Record<>
//----------------
/*

// Пример:

configurePageFor(itemType: ItemType): ConfigurePage {
    const pages: Record<ItemType, () => ConfigurePage> = {
        [ItemType.FreestyleProject]: () => this.configureFreestylePage,
        [ItemType.Pipeline]: () => this.configurePipelinePage,
        [ItemType.MultiConfigurationProject]: () => this.configureMultiConfigurationPage,
        [ItemType.Folder]: () => this.configureFolderPage,
        [ItemType.MultibranchPipeline]: () => this.configureMultibranchPipelinePage,
        [ItemType.OrganizationFolder]: () => this.configureOrganizationFolderPage,
    };
    return pages[itemType]();
}



interface StudentScores {
    Alice: number,
    Bob: number,
    John: number,
    Jill: number
};

type Student = "Alice" | "Bob" | "John" | "Jill";

const studentScores: Record<Student, number> = {
    Alice: 95,
    Bob: 87,
    John: 90,
    Jill: 93
};

// keys: Alice, Bob, John, Jill
// values: 95, 87, 90, 93

const pages: Record<ItemType, () => ConfigurePage> = {}


const name = "Alice";
{
    [name]: "student"
}
*/
