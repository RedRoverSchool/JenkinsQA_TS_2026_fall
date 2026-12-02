import { Page } from "@/base";
import { test, expect, App } from "@/POM/fixtures/baseFixture";

test.describe("Playground Tests - not real tests", () => {
	test("name of the test", async ({ app }: { app: App }) => {
		// test here
	});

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

	// steps test
	// --------------------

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
