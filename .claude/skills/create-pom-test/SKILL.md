---
name: create-pom-test
description: Write new Playwright POM tests under /POM/tests from a test case (a `*.testcases.md` entry, a test plan scenario, or a plain description). Use when the user asks to "create", "write", "automate" or "add" a test / test case in POM. For converting an existing legacy spec in /tests, use convert-to-pom instead.
argument-hint: <TC id | path to .testcases.md | description> [target spec]
---

# Create a new POM test

Input: a test case with an ID, steps and expected result. Usually from `POM/plans/user_stories/*.testplan.md` (written by the `qa-manager` agent), or described by the user.
Output: an automated test in `POM/tests/<PageName>.spec.ts`, plus any missing page object methods, test data, or flow.

Read the existing POM code before writing anything. Reuse beats creating new things. The project evolves, so verify the conventions below against current code (`POM/tests/HomePage.spec.ts` is the reference spec).

## Project rules (from README.md, must follow)

- Students must not install libraries or plugins, and must not modify config files. Never touch `README.md`, `package.json`, `package-lock.json`, `playwright.config.ts`, `.gitignore`, `base.ts`, `global-setup.ts`, `ci.yml`, `cancel.yml`, `wait-for-jenkins.sh`, `cleanData.ts`, or any other non-test file outside `POM/`.
- Spec file names are relevant to the page / user story. Each `test` is one test case. Global cleanup runs before each test, so a test starts with a clean Jenkins and must not depend on other tests.

## Naming

- **Test title**: `TC_<US>.<NNN>.<NN> | <Verify ...>` exactly as in the test case (e.g. `TC_01.003.05 | Verify that item is not created from non-existing source`). New POM-only tests use `TC_POM_<US>.<NNN>.<NN>` (e.g. `TC_POM_10.001.01`). Variants of one case add a trailing `.1`, `.2` (e.g. `TC_POM_10.001.01.1`). Titles start with "Verify".
  - Take the ID from the test case. Never invent one. If the user gave none, grep `POM/tests` and `tests/` for the highest existing `NNN.NN` of that user story and propose the next one; if the ID already exists anywhere, report the clash instead of reusing it.
  - Parameterized tests put the parameter in the title (`${itemType}`), so IDs stay unique.
- **describe**: one `test.describe` per page, named after the page: `"Home Page Tests"`, `"New Item Page Tests"`. Accessibility tests go in a separate `"<Page> Accessibility Tests"` describe with `{ tag: "@a11y" }`.
- **Spec file**: `POM/tests/<PageName>.spec.ts` (PascalCase, same as the page object). Append to the file if it exists (check its `describe` names); otherwise create it.
- **Page object**: `<Name>Page.ts`. Locators are nouns (`saveButton`, `itemNameField`), actions are what the user does (`clickSaveButton`, `fillItemNameField`).
- **Test data**: `POM/testData/<page>Data.ts`, exported as `<page>Data`.

## Conventions

- Spec imports and signature:

  ```ts
  import { test, expect, type App } from "@/POM/fixtures/baseFixture";

  test("TC_xx.xxx.xx | Verify ...", async ({ app }: { app: App }) => {
  ```

- Pages are reached through `app.pages.<page>` (e.g. `app.pages.homePage`), flows through `app.flows.<flow>`, accessibility through `app.accessibility`. `app.configurePageFor(itemType)` returns the configure page for a type. Use `app.getCurrentUrl()` instead of `page.url()`.
- Page objects extend `BasePage` (from `./@components`), which gives `header`, `footer`, `this.page`. Pages live in `POM/pageObjects/app/pages/` (`ConfigurePage/`, `StatusPage/` subfolders for those kinds).
  - Locators: arrow-function properties in a `// locators` section: `saveButton = () => this.page.locator("...")`.
  - Actions: `async` methods in an `// actions` section, returning `Promise<void>` (or `Promise<this>` for fluent form filling).
- **No `expect` in page objects** and don't expose `page` from them. Assertions are in the spec, after the actions, separated by a blank line (arrange/act, blank line, assert).
- A new page needs: the class, an export in `pages/index.ts` (or the subfolder's `index.ts`), and a lazy getter + private `_field` in `PageManager.ts`. A new flow goes in `POM/testFlows/` and a getter in `FlowManager.ts`.
- Repeated setup uses `app.flows.createItemFlow.createItem(SourceLink.NewItemLink, name, ItemType.X)` (and its other methods, e.g. `fillItemName`, `duplicateItem`) rather than repeating the clicks. Header actions: `app.pages.<page>.header.clickLogo()`; don't duplicate them.
- Test data: no magic strings in specs. Names/enums come from `POM/testData/jobInfoData.ts` (`jobInfoData.itemName`, `altItemName`, `itemTypes`, enums `ItemType`, `SourceLink`), messages from `errorMessagesData.ts`, etc. Random data via `@faker-js/faker` (already installed) inside the testData file.
- Parameterized cases: loop over `jobInfoData.itemTypes` (or the relevant list) with `forEach`/`for...of`, as in `HomePage.spec.ts`.
- Style: tabs, double quotes, semicolons, `@/` path alias, no comments that restate the code.

## Procedure

1. **Get the test case.** If given an ID or file, read the entry (title, preconditions, steps, expected result). If several cases are requested, write each as its own test. If the case is ambiguous or has no expected result, ask rather than guess.
2. **Check existing coverage**: grep `POM/tests` and `tests/` for the ID and for the scenario. If the test already exists, say so and stop (or ask).
3. **Map each step to a page** and note transitions (Home -> New Item -> Configure -> Status ...). Decide which `describe`/spec file the test belongs to (the page where the verified behavior is observed, as in the test case file's grouping).
4. **Reuse first**: grep `POM/pageObjects`, `POM/testFlows` and `POM/testData` for the selectors and similar method names. Use what exists even if named slightly differently.
5. **Add what's missing**, minimally, to the right page object / testData / flow. If a selector is needed, find it in the real UI: use the Playwright MCP browser against the local Jenkins from `.env` (never print credentials) and prefer stable selectors (`id`, `data-*`, `aria`, role, text) over long CSS chains. Name items you create while exploring with a `qa-explore-` prefix and delete only those.
6. **Write the test** in the spec: preconditions via flows/setup, then the steps, then the assertion(s) matching the expected result exactly. One test checks one expected result; don't pile unrelated assertions.
7. **Verify**:
   - `npx tsc --noEmit` passes.
   - Run it: `npx playwright test POM/tests/<file> -g "<TC id>"` (needs the Jenkins from `.env` running). If Jenkins isn't reachable, say so rather than claiming it passes.
   - Run it once more or with `--repeat-each=2` if it touches timing-sensitive UI, to catch flakiness. Never fix flakiness with fixed sleeps (`waitForTimeout`); use web-first assertions.
   - Check that the test fails when the expected behavior is wrong (e.g. break the assertion locally) when the case is a negative one, so it doesn't pass vacuously.
8. **Report**: tests added (IDs), page objects/methods/testData/flows added vs reused, results of the run, and anything uncertain. Don't commit or push unless asked.

## Rules of thumb

- Don't modify existing tests or unrelated files. Keep the change small: usually one spec, 0-2 page objects, maybe a testData file.
- Don't implement test cases that need features Jenkins doesn't have in this instance; report them.
- Test placeholder names like `acc1` in existing specs are not a pattern to copy; use proper `TC_...` IDs.
- Don't duplicate `testcases.md` content into the spec as comments; the ID in the title is the link.

## Example

Test case (`POM/tests/HomePage.testcases.md`):

> **TC_POM_10.001.01 | Verify visibility of Manage Jenkins option** — Steps: open the Home Page. Expected: the Manage Jenkins link and its icon are visible in the header.

Spec (`POM/tests/HomePage.spec.ts`, inside `test.describe("Home Page Tests", ...)`):

```ts
test("TC_POM_10.001.01 | Verify visibility of Manage Jenkins option", async ({ app }: { app: App }) => {
	await expect(app.pages.homePage.header.manageJenkinsActionLink()).toBeVisible();
	await expect(app.pages.homePage.header.manageJenkinsIcon()).toBeVisible();
});
```

A multi-step case with setup (`TC_01.002.12 | Verify deleting a folder`):

```ts
test("TC_01.002.12 | Verify deleting a folder", async ({ app }: { app: App }) => {
	await app.flows.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.Folder);

	await app.pages.configureFolderPage.clickSaveButton();
	await app.pages.statusFolderPage.clickDeleteFolderButton();
	await app.pages.statusFolderPage.clickConfirmDeleteButton();

	await expect(app.pages.homePage.itemName().filter({ hasText: jobInfoData.itemName })).not.toBeVisible();
});
```
