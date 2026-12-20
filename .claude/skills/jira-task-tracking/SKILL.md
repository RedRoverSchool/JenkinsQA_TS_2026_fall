---
name: jira-task-tracking
description: Track QA work in Jira for a user story. Creates a Task ticket linked to the Story when qa-manager starts the test plan, moves it to In Progress when test generation starts, and (only with user permission) marks it Done once the tests are generated and approved. Use from the qa-manager agent, or when the user asks to create/update the QA task ticket for a story.
argument-hint: <story key, e.g. KAN-12> [start-plan | start-tests | finish]
---

# Jira task tracking for a story

One Task ticket per Story, linked to the Story, tracking the QA work (test plan, then test generation).

Site: `qatester26nama.atlassian.net`, project ID 10001. Use the Atlassian MCP tools (load them with ToolSearch if deferred). Get the `cloudId` once via `getAccessibleAtlassianResources`.

## Lifecycle

| Phase | Trigger | Jira action | Ask first? |
|---|---|---|---|
| `start-plan` | qa-manager starts the test plan | Create Task, link to Story | Show title and description, then create |
| `start-tests` | qa-manager starts test generation (after plan approval) | Transition Task to In Progress and assign it to the current user | No |
| `finish` | Tests are generated and the user approved them | Transition Task to Done | **Yes, always** |

## start-plan: create and link

1. Read the Story (key, summary). Check for an existing QA Task first: search `project = 10001 AND issuetype = Task AND issue in linkedIssues(<STORY-KEY>) AND summary ~ "QA"`. If one exists, reuse it and don't create a duplicate. Tell the user which one.
2. Draft the Task:
   - Summary: `QA: Test plan and test cases for <STORY-KEY> <story title>`
   - Description: story link, scope (test plan -> test cases -> automation), the numbered AC list, and the planned file paths (`POM/plans/user_stories/<feature>.testplan.md`, `POM/tests/<Feature>.testcases.md`).
   - Issue type: Task. Project: 10001. Assignee: the current user (accountId from `atlassianUserInfo`), set at creation unless the user names someone else.
3. Create it with `createJiraIssue` (with the assignee), then link it to the Story. If creating with a parent isn't valid for Task, use an issue link via `discover` -> `createIssueLink` (type `Relates`, or the project's "Blocks"/"Tests" type if available; check the available link types first and prefer the one the user names).
4. Verify by reading the Task back: confirm the link to the Story exists and the assignee is set. Report the Task key and link.
5. Leave the Task in To Do during planning.

## start-tests: In Progress

Run only after the user approved the test plan and qa-manager begins writing test cases / automation.
1. Find the Task (the linked QA Task for the Story).
2. Get available transitions (`getTransitionsForJiraIssue` or via `discover`), pick the one named "In Progress", and apply `transitionJiraIssue`. Never guess a transition id.
3. Make sure the Task is assigned to the user doing the work (it is set at creation; if missing, get their accountId from `atlassianUserInfo` and set it with `editJiraIssue`). If the Task is already assigned to someone else, don't reassign; tell the user and ask.
4. Confirm the new status and assignee. If the Task is already In Progress and assigned to the user, do nothing.

## finish: Done (permission required)

1. When the tests are generated, summarize: story key, Task key, files created, number of tests, AC coverage.
2. Ask on its own line, e.g.: "Tests for KAN-12 are generated and approved. Want me to move task KAN-34 to Done?"
3. Transition to Done only after an explicit yes. If the user says no or wants changes, leave the Task In Progress.
4. Optionally add a comment on the Task listing the files created (only if the user agrees).

## Rules
- Never create more than one QA Task per Story.
- Never move a ticket to Done without explicit approval in this conversation. Approval for one story doesn't carry to another.
- The assignee is always the current Atlassian user (`atlassianUserInfo`); never guess an accountId.
- Never modify the Story itself (status, fields). Only the Task and the link.
- If a Jira call fails, report the error and stop; don't retry with invented IDs or transition names.
- Don't print credentials or tokens.
