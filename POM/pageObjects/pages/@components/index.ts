import { expect, Page } from "@playwright/test";
import { Header } from "./Header";
import { Footer } from "./Footer";

export abstract class BasePage<HomePage> {
	private _header: Header<HomePage> | null = null;
	private _footer: Footer | null = null;

	constructor(protected readonly page: Page, private readonly goHome: () => HomePage) {}

	get header() {
		return (this._header ??= new Header<HomePage>(this.page, this.goHome));
	}

	get footer() {
		return (this._footer ??= new Footer(this.page));
	}

	async verifyUrl(regExpr: RegExp) {
		await expect(this.page).toHaveURL(regExpr);
	}

	async getUrl(): Promise<string> {
        return this.page.url();
    }
}
