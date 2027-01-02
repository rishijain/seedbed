# 02: Set up Cloudflare and deployment

**What to build:** The placeholder page is live on a workers.dev address, on the Workers Free plan. A merge to the main branch deploys through Workers Builds, including database changes.

**Blocked by:** 01

**Status:** blocked

**Your steps (never paste passwords, keys or tokens into a chat):**

- [ ] Create the Cloudflare account
- [ ] Sign in to Cloudflare from your machine through the browser
- [ ] Create the D1 database
- [ ] Connect the GitHub repo to Workers Builds and authorise access

**Acceptance criteria:**

- [ ] The live page shows a value read from the live D1 database
- [ ] A merge to main deploys without a manual step
- [ ] A new migration is applied by that deploy
- [ ] No credentials are committed to the repo
