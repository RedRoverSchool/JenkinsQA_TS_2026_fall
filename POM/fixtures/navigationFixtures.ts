import { BasePage } from "../pageObjects/pages/@components";
import { HomePage } from "../pageObjects/pages/HomePage";
import { test as base, App } from "./baseFixture"

export interface NavigationFixtures {
    navigateToHomePageFrom: (page: BasePage<HomePage>) => Promise<void>;
}

export const test = base.extend<NavigationFixtures>({

    navigateToHomePageFrom: async ({ app }: { app: App }, use) => {

        const navigateToHome: NavigationFixtures["navigateToHomePageFrom"] = async ( page: BasePage<HomePage> ) => {
            await page.header.clickLogo();
        };

        await use(navigateToHome);
    },

});


export const expect = base.expect;
export type { App };
