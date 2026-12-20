# Test Plan: New Item > Create a new item

## 1. Story
- Jira: KAN-5, "ID: US_01.001 | New Item > Create a new item" (https://qatester26nama.atlassian.net/browse/KAN-5), status To Do.
- As a user, I want to create a new item, so that I can set up a new automated CI/CD workflow.

### Acceptance criteria
- AC-1: Clicking **New Item** in the left-hand menu opens the item creation page, where the user can enter a name and select an item type.
- AC-2: If the name is blank or has unsupported special characters (/, ",", ., !, %, $, &, ;, :), a warning appears saying the name is invalid, and **OK** stays disabled.
- AC-3: If the name already exists in the current folder, the warning "A job already exists with the name [Name]" appears, and **OK** stays disabled.
- AC-4: A valid, unique name plus an item type (e.g. Freestyle, Pipeline, Multibranch Pipeline) and **OK** creates the item and redirects to that item's configuration page.
- AC-5: The user can skip the configuration page and click the Jenkins icon (top left) to reach the Dashboard, where the new item is listed.

### Additional acceptance criteria (AC-6 to AC-10, posted as a comment on KAN-5, description unchanged)
Proposed by QA from observed Jenkins behavior; not yet confirmed by the product owner. This plan treats AC-1 to AC-10 as the full set, and each AC has its own scenario.
- AC-6: A name containing one of `/ \ ! % $ & ; : @ ? # * < > ^ | [ ]` shows "‘X’ is an unsafe character" and **OK** stays disabled.
- AC-7: A name that is exactly `.` or `..` shows "“.” is not an allowed name" (or "“..” ...") and **OK** stays disabled.
- AC-8: A spaces-only or cleared name shows "This field cannot be empty, please enter a valid name" and **OK** stays disabled; an untouched empty field shows no warning, **OK** disabled.
- AC-9: A duplicate name, also differing only in case, shows "A job already exists with the name ‘Name’" (curly quotes) and **OK** stays disabled.
- AC-10: **OK** stays disabled until an item type is selected, even with a valid name.
- Open point on AC-2: "," and "." inside a name are accepted by Jenkins; remove from AC-2 or treat as a defect.

### AC-2 as observed (actual Jenkins behavior per character)
Name used: `a<char>b`. In every row OK is disabled.

| Input | Warning shown |
|-------|---------------|
| untouched empty field | none (OK disabled only) |
| field cleared after typing, or spaces only | "This field cannot be empty, please enter a valid name" |
| `.` | "“.” is not an allowed name" |
| `..` | "“..” is not an allowed name" |
| `/` `\` `!` `%` `$` `&` `;` `:` `@` `?` `#` `*` `<` `>` `^` `\|` `[` `]` | "‘X’ is an unsafe character" (X is the typed character, e.g. "‘/’ is an unsafe character") |
| `,` `"` `'` `{` `}` `(` `)` `=` `+` `~` `` ` `` `-` `_` space, and `.` inside a name (`a.b`) | no warning (name accepted) |

Observed by script on a local Jenkins 2.580.1 session that was not logged in (login with the `.env` credentials failed; the page still worked). Re-check as a logged-in admin.

## 2. Scope
Item creation from the New Item page for the common item types, validation of the name, and the first redirect (configure page, then Dashboard).

Out of scope: item configuration contents, "Copy from" and Folder-specific behavior (see `POM/tests/CreateFolder.testplan.md`), permissions, items created inside a folder (only partly covered by AC-3).

## 3. Observed flow (local instance, Jenkins at localhost:8080, empty Dashboard)
1. Dashboard side panel shows **New Item** and **Build History**. Clicking New Item opens `/view/all/newJob` (direct `/newJob` also works).
2. New Item page: field `#name` ("Enter an item name"), the item type tiles, and `#ok-button`. OK is disabled at first.
3. Validation messages observed (shown in `.error` inside `.validation-error-area`, not in `.input-validation-message`):
   - Spaces only: "This field cannot be empty, please enter a valid name"
   - `.`: "“.” is not an allowed name"
   - `/ \ ! % $ & ; : @ ? # * <`: "‘X’ is an unsafe character"
   - Existing name: "A job already exists with the name ‘qa-explore-A’" (also for a different case, `QA-EXPLORE-a`, on this instance).
   - OK is disabled in all these cases.
4. Valid unique name plus a type enables OK. With a valid name but no type selected, OK stayed disabled. Clicking OK opens `/job/<name>/configure`.
5. Clicking the Jenkins logo (`#jenkins-home-link`) from the configure page opens the Dashboard, where the item is listed. This was seen for Freestyle and Pipeline. Multibranch Pipeline also opened its configure page and was listed on the Dashboard.
6. Enter key on a duplicate name did not submit (URL stayed `/newJob`).

Cleanup: the three items created (`qa-explore-A`, `-P`, `-M`) were deleted afterward.

### Deviations from the story (observed, reported in Jira comment on KAN-5)
- D-1 (AC-2): "," and "." inside a name (`a,b`, `a.b`) are accepted (OK enabled). Only `.` and `..` as the whole name are rejected. `"` is also accepted although the AC does not mention it. Needs product confirmation.
- D-2 (AC-2): an untouched empty field shows no message (OK disabled only); a spaces-only or cleared field does show one.
- D-3 (AC-2): warning wording is "‘X’ is an unsafe character" or "“.” is not an allowed name", not a generic "invalid" message.
- D-4 (AC-2): `\ @ ? # * < > ^ | [ ]` are also rejected, though not listed in the AC.
- D-5 (AC-3): message uses curly quotes (‘Name’), not square brackets.
- D-6 (AC-3): a duplicate that differs only in case is also flagged (may depend on OS).
- D-7 (AC-4): with a valid name and no item type, OK stays disabled (not stated in the AC).
- D-8 (AC-5): wording "after selecting an item type" is ambiguous.
- The empty-field state before typing shows no message: not specified in the story.

## 4. Test data
| Data | Values |
|------|--------|
| Valid names | `qa-explore-A`, `qa-explore name` (space), `a.b`, `a,b` (observed accepted), digits only |
| Invalid names | empty, `   `, `.`, `..`, and names containing `/ \ ! % $ & ; : @ ? # * < > ^ | [ ]` |
| Duplicate | an existing item name; same name in different case |
| Item types | Freestyle project, Pipeline, Multibranch Pipeline (plus Multi-configuration, Folder, Organization Folder for extras) |
| Long name | 255+ characters (not verified, see section 8) |

## 5. Scenarios

### AC-mapped (one scenario per AC; AC-4 has two for item types)
| Scenario | Title | Priority | AC |
|----------|-------|----------|----|
| NI-01 | New Item link opens the creation page with name field, item types and disabled OK | High | AC-1 |
| NI-02 | AC-2 as written: blank name and each character listed in AC-2 (`/ , . ! % $ &  ; :`) gives a warning and OK disabled. Expected failures: `,` and `.` inside a name are accepted (D-1); an untouched empty field shows no warning (D-2); wording is not "invalid" (D-3) | High | AC-2 |
| NI-03 | Each unsafe character `/ \ ! % $ & ; : @ ? # * < > ^ \| [ ]` shows "‘X’ is an unsafe character" and keeps OK disabled (one case per character, D-4) | High | AC-6 |
| NI-04 | Duplicate name in the same folder shows a "A job already exists with the name ..." warning and OK is disabled (wording differs from `[Name]`, D-5) | High | AC-3 |
| NI-05 | Valid unique name and type Freestyle, click OK: configure page opens | High | AC-4 |
| NI-06 | Same for Pipeline and Multibranch Pipeline | High | AC-4 |
| NI-07 | From the configure page, click the Jenkins icon: Dashboard lists the new item | High | AC-5 |
| NI-08 | Names `.` and `..` show "“.” is not an allowed name" (or "“..” ...") and OK is disabled | High | AC-7 |
| NI-09 | Spaces-only or cleared name shows "This field cannot be empty, please enter a valid name"; untouched empty field shows none; OK disabled in all | High | AC-8 |
| NI-10 | Duplicate name, also differing only in case, shows "A job already exists with the name ‘Name’" (curly quotes) and OK is disabled (D-6) | High | AC-9 |
| NI-11 | Valid name but no item type selected: OK stays disabled; selecting a type enables it | High | AC-10 |

### Extra (not from an AC)
| Scenario | Title | Priority |
|----------|-------|----------|
| NI-X2 | Names with `,` and `.` inside (`a,b`, `a.b`) are accepted, conflicting with AC-2 (D-1, needs decision) | Medium |
| NI-X5 | Enter key on a duplicate or invalid name does not submit | Low |
| NI-X6 | Name with a space is accepted | Low |
| NI-X7 | Very long name (255+): documented behavior, no server error | Low |
| NI-X8 | Duplicate name inside a folder vs same name at root | Low |
| NI-X9 | Switching item type before OK keeps OK enabled | Low |

## 6. AC coverage map
| AC | Scenarios | Test IDs |
|----|-----------|----------|
| AC-1 | NI-01 | TC_01.001.28 |
| AC-2 | NI-02 (extra NI-X2) | TC_01.001.29, .30, .39 |
| AC-3 | NI-04 (extra NI-X8) | TC_01.001.32 |
| AC-4 | NI-05, NI-06 | TC_01.001.33 |
| AC-5 | NI-07 | TC_01.001.34 |
| AC-6 | NI-03 | TC_01.001.31 |
| AC-7 | NI-08 | TC_01.001.35 |
| AC-8 | NI-09 | TC_01.001.36 |
| AC-9 | NI-10 | TC_01.001.37 |
| AC-10 | NI-11 | TC_01.001.38 |

Every AC from AC-1 to AC-10 has at least one scenario of its own; none are merged. AC-6 to AC-10 are proposed and need product owner confirmation.

## 6a. Automated test IDs
Implemented in `POM/tests/NewItemPage.spec.ts` (describe "New Item Page Tests"). Loops over characters or names run inside one test to save run time; AC-4 stays one test per item type.

| Scenario | AC | Test ID |
|----------|----|---------|
| NI-01 | AC-1 | TC_01.001.28 |
| NI-02 | AC-2 | TC_01.001.29, TC_01.001.30, TC_01.001.39 (expected fail, D-1) |
| NI-03 | AC-6 | TC_01.001.31 |
| NI-04 | AC-3 | TC_01.001.32 |
| NI-05 | AC-4 | TC_01.001.33 (Freestyle) |
| NI-06 | AC-4 | TC_01.001.33 (Pipeline, Multibranch Pipeline) |
| NI-07 | AC-5 | TC_01.001.34 |
| NI-08 | AC-7 | TC_01.001.35 |
| NI-09 | AC-8 | TC_01.001.36 |
| NI-10 | AC-9 | TC_01.001.37 |
| NI-11 | AC-10 | TC_01.001.38 |

Latest run: 14 tests passed (about 34 seconds); TC_01.001.39 passes as an expected failure until Jenkins rejects `,` and `.` or the story changes.
Not automated: extras NI-X2, NI-X5 to NI-X9.

## 7. Existing automated coverage
Before this work: `TC_01.001.17` (8 unsafe characters, message "is an unsafe character") in `NewItemPage.spec.ts`, and `RF_01.001.3{ItemType}` / `TC_01.001.03` in `HomePage.spec.ts` (item creation and Dashboard listing). All AC-1 to AC-10 now have automated tests (section 6a); `TC_01.001.17` overlaps with AC-6 (`TC_01.001.31`) and is left unchanged.

## 8. Risks and open questions
- Deviations D-1 to D-8 were posted as a comment on KAN-5; waiting for the product owner's answer. NI-02 is expected to fail on D-1 to D-3 until the story is clarified; test cases for D-5 and D-6 assert observed behavior and are flagged until confirmed.
- AC-6 to AC-10 are proposals; if the product owner changes them, scenarios NI-03 and NI-08 to NI-11 change accordingly.
- AC-2 vs behavior: `,` and `.` (inside a name) are accepted by Jenkins here. Is the story wrong or is it a defect?
- AC-2 says a warning appears for a blank name; an empty field shows none. Expected wording is not defined.
- Warning wording: AC-3 uses `[Name]`, Jenkins shows ‘Name’ with curly quotes.
- Item types depend on installed plugins; Multibranch Pipeline and Organization Folder need them.
- Case-insensitive duplicates may depend on the OS/filesystem; verify on the CI instance.
- AC-5 reads ambiguously ("after selecting an item type"). Interpreted as: after creating, skip configure and click the logo.
- Not observed by me: 255+ name, duplicate inside a folder, Multi-configuration, Folder and Organization Folder creation, Enter key on a valid name, non-admin users.
- Use unique names (timestamp/faker) to avoid collisions between runs.
