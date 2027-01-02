# Idea and To-do Tracker: v1 spec

One web app that holds every Idea and To-do. Terms follow [GLOSSARY.md](../../GLOSSARY.md). The reasoning behind each decision is in the tickets linked from [the map](map.md).

## Scope

- Web app used on phone and laptop. Online only.
- One shared set of Items for the user and, optionally, their partner.
- Capture, list with search and filters, change state.

Not in v1: Push to GitHub (planned for v2, see the end); reminders and due dates; capture from Slack or email; native apps; offline use; images, files and audio; import; the software factory; backups or export.

## Items

| Field | Rules |
|---|---|
| Title | Required |
| Description | Optional text; may contain links |
| State | Open, Done or Dropped; every change is reversible |
| Category | Idea, To-do or none; more Categories may come later |
| Tags | Any number, chosen from the Tag list; no folders |

Items are not deleted and are kept indefinitely.

## Tag list

- The list of Tags is a file in the app's repo (`tags.txt`), one Tag per line.
- A Tag is added by editing the file. The change takes effect when it is merged to main and deployed.
- The app offers only the Tags in this file, to users and to automatic suggestion. There is no screen for creating or editing Tags.
- A Tag removed or renamed in the file stays on the Items that already have it, and can still be filtered on or removed from them. It is no longer offered.

## Screens

Follow layout C in the Paper style from the [prototype](prototype/ui-prototype.html) (`?variant=C&style=paper`). It is a guide to look and layout, not code to reuse.

- **Laptop:** three columns: Idea, To-do, No Category.
- **Phone:** one column with tabs for the three.
- **Capture:** a bar docked at the bottom. The description field and Save appear once a title is typed. Typed text is kept on the device until it is saved.
- **Filters:** search, a state dropdown (Open by default) and a row of Tags. Filters combine. The columns or tabs serve as the Category filter.
- **Search:** matches any part of the title, ignoring case. Descriptions are not searched.
- **Order:** newest first, by when the Item was created. Editing an Item does not move it.
- **Item:** a circle toggles Open and Done. Tapping an Item opens a pop-up to edit the text, state, Category and Tags.
- **Badge:** an Item without a Category shows "No Category". This is not a Tag.
- **Style:** off-white, serif headings and titles, thin rules instead of boxes, plain `#tag` text, red used sparingly. Dark mode was not covered.

## Automatic Category and Tags

- Model: Claude Haiku 5.5 (`claude-haiku-5-5`). Keep the model easy to swap. It has not been tested on real Items.
- Runs once, after a new Item is saved. Saving never waits on it. Edits do not run it again, and there is no "suggest again" button.
- Sets the Category, never over a user's choice.
- Applies up to 3 Tags from the Tag list, alongside any the user added. The user can remove them. If the Tag list is empty, it suggests none.
- On failure it retries once. After that the Item gets no suggested Tags and has no Category unless the user sets one.

## Stack and operations

- Cloudflare Workers Free with D1, on a `workers.dev` address. Nothing runs on the existing Hetzner server.
- TypeScript. One Worker serves a React front end (built with Vite) and a small Hono API. Plain SQL.
- A merge to the main branch on GitHub deploys through Workers Builds, including database changes.
- The Anthropic API key is an encrypted Worker secret.
- Recovery is D1's 7-day restore only. Damage noticed later cannot be undone, and there is no copy outside Cloudflare.
- Cost: hosting $0; the model about $0.08 a month at 500 Items (estimate). The API has a $5 minimum credit purchase, and credits expire after a year.

## Login

Cloudflare Access emails a one-time code to allowed addresses only. No app password. The partner is added by their own email. Sessions last at most one month.

## Acceptance

- No automated tests are required, and there is no required checklist.
- Required check: open the app with an email that is not the user's or the partner's and confirm it is refused.
- v1 is accepted when the user has used it and says it is good.

## Needed from the user before or during the build

- A Cloudflare account.
- An Anthropic API key with credit.
- The GitHub repo that holds the app's code.
- The email addresses allowed to log in.

## v2: Push to GitHub

Not built in v1.

One fixed **public** repo: anything pushed, including later updates, can be read by anyone.

- A manual button on any Open Item, whatever its Category. One issue per Item.
- The issue is the title and description, unchanged. No labels, Tags, Category or link back to the app.
- The Item stays Open and gets the Pushed marker.
- Every later save sends the title and description, overwriting edits made on GitHub. Labels and comments are untouched. Tag and Category changes send nothing.
- Done closes the issue as completed, Dropped closes it as not planned, Open reopens it. Open or closed status is sent only when the Item's state changes.
- **Failed first Push:** the Item stays unpushed and shows an error and a retry button. No automatic retries; a rare duplicate after a timeout is accepted.
- **Failed update:** the change is kept in the app, the Item shows that its issue is out of date, and a retry button is offered.
- **Deleted issue:** show an error and offer to remove the Pushed marker so the Item can be Pushed again.

### Additions to Items and screens

- **Pushed field:** a marker linking to the GitHub issue; separate from state and Tags.
- **Pushed filter:** off by default; on shows only Pushed Items.
- **Push button:** in the Item's pop-up.
- **Pushed marker:** "Pushed to GitHub", styled like a Tag and linking to the issue. It is not a Tag: it is not in `tags.txt`, cannot be removed like one and is not in the Tag filter row (the Pushed filter covers it).
- **Push errors:** one short line of red text with a "Retry" link, on the Item and in its pop-up. For a deleted issue the link is "Remove marker". Keep it simple; it can change later.

### Setup

- The GitHub token is an encrypted Worker secret.
- GitHub access is a fine-grained personal access token from the user's account, limited to the one repo with issues permission only. Issues show the user as author.
- The name of the public repo for Pushed issues, and a token for it.
