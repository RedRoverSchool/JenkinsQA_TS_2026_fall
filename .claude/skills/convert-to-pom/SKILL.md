---
name: convert-to-pom
description: Convert a regular Playwright test (raw `page.locator(...)` calls, usually in /tests) into a Page Object Model test under /POM. Use when the user asks to "convert", "migrate", "port" or "refactor" a spec to POM.
argument-hint: <path to spec file> [TC id]
---

# Convert a regular Playwright test to POM

Input: a spec in `tests/` (imports `test, expect, Page` from `@/base`, uses `page.locator(...)` directly).
Output: a POM spec in `POM/tests/` that uses `app.<somePage>` and page objects in `POM/pageObjects/pages/`.

Read the existing POM code before writing anything. Reuse beats creating new things.

## Project conventions (verify against current code; it evolves)

- **Spec**: `import { test, expect, App } from "@/POM/fixtures/baseFixture";`, test signature `async ({ app }: { app: App })`. One `test.describe` per page, named after the page (e.g. `"Configure Freestyle Project Page Tests"`). Keep the original `TC_xx.xxx.xx | ...` title unchanged. The test ID must remain exactly the same: don't add a `POM` prefix, a suffix, or invent a new ID, even if a similar ID already exists in `POM/tests/` (in that case, mention the clash in the report instead of changing the ID).
- **Page objects** extend `BasePage` (from `./@components`), which provides `header`, `footer` and `this.page`. Pages are in `POM/pageObjects/pages/` (grouped in `ConfigurePage/` and `StatusPage/` folders where applicable).
  - Locators are arrow-function properties in a `// locators` section: `saveButton = () => this.page.locator("...")`.
  - Actions are `async` methods in an `// actions` section: `clickX`, `fillX`, `selectX`, `getX`. Return `Promise<void>`, or `Promise<this>` for fluent chaining of form-filling steps.
  - Assertions stay in the spec (`await expect(app.page.locator()).toBe...`), not in page objects.
- **App** (`POM/pageObjects/App.ts`): every page is exposed through a lazy getter (`get homePage() { return (this._homePage ??= new HomePage(this.page)); }`) backed by a private `_field`. A new page needs both, plus the import. Use `app.getCurrentUrl()` instead of `page.url()`.
- **Test data** goes in `POM/testData/*Data.ts` (global data in `globalData.ts`; enums `ItemType`, `SourceLink` in `jobInfoData.ts`). No magic strings in specs. Move data imported from `tests/testData/` into a POM `testData` file (don't import across from the legacy folder).
- **Flows**: repeated multi-page sequences live in `POM/testFlows/` (e.g. `app.createItemFlow.createItem(SourceLink.NewItemLink, name, ItemType.X)` replaces: click New Item, fill name, select type, click OK). Prefer this over the legacy fixtures `itemCreationFixtures` / `navigationFixtures` (marked for removal in `POM/TODO.txt`).
- **Header/footer** actions (logo, search, manage Jenkins, user menu, version link) are already in `@components/Header.ts` / `Footer.ts`: use `app.<page>.header.clickLogo()`, don't duplicate.
- Style: tabs, double quotes, semicolons. Paths use the `@/` alias.

## Procedure

1. **Read** the source spec and its imported data. If only one test is named (by TC id), convert just that one.
2. **Map each step** to the page it happens on. Walk the flow and note page transitions (Home -> New Item -> Configure ... -> Status).
3. **Look for existing coverage first**: grep `POM/pageObjects` for the selector string and for similar method names. Reuse an existing locator/method even if the name differs slightly. If an existing selector differs from the one in the legacy test, keep the legacy selector's intent but don't silently change behavior.
4. **Add what's missing** to the right page object (or create a new page class extending `BasePage` plus the `App` getter). Name locators by what the element is (`saveButton`, `itemNameField`), actions by what the user does (`clickSaveButton`).
5. **Replace repeated setup** with an existing flow/method (`createItemFlow`, `header.clickLogo()`).
6. **Write the POM spec** in `POM/tests/<PageName>.spec.ts`. Append to the file if it exists for that page (check `describe` names); otherwise create it. Don't move the old test file's other tests.
7. **Test data**: replace literals/imports with POM `testData` entries.
8. **Verify**:
   - `npx tsc --noEmit` passes.
   - Run the converted test: `npx playwright test POM/tests/<file> -g "<TC id>"` (needs the Jenkins instance from `.env` running; if it isn't reachable, say so rather than claiming it passes).
   - Behavior matches the original: same actions, same assertions, nothing dropped or added.
9. **Don't delete the legacy test** unless the user asks. Report: what was converted, which page objects/methods were added vs reused, anything uncertain.

## Rules of thumb

- Don't put `expect` in page objects, and don't expose `page` from them.
- Don't change selectors "to be better" while converting; this is a refactor, not a rewrite. Mention improvements as suggestions.
- Don't refactor unrelated files (`App.ts` restructuring is already a tracked TODO).
- Keep the change minimal: one converted test should usually touch one spec, 0-2 page objects, and maybe `App.ts` and a testData file.

## Example

Before (`tests/ad-сreateNewItem.spec.ts`):

```ts
await page.locator("#side-panel a[href$='newJob']").click();
await page.locator("#name").fill(jenkinsData.itemName);
await page.locator(".hudson_model_FreeStyleProject").click();
await page.locator("#ok-button").click();
await page.locator(".app-jenkins-logo").click();
await expect(page.locator("#projectstatus .jenkins-table__link")).toHaveText(jenkinsData.itemName);
```

After (`POM/tests/HomePage.spec.ts`):

```ts
await app.createItemFlow.createItem(SourceLink.NewItemLink, jobInfoData.itemName, ItemType.FreestyleProject);
await app.configureFreestylePage.header.clickLogo();

await expect(app.homePage.itemName()).toHaveText(jobInfoData.itemName);
```

All selectors above already exist in `HomePage`, `NewItemPage`, `Header`, so nothing new needed.
