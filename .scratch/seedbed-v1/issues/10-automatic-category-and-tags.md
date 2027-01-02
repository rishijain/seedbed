# 10: Automatic Category and Tags

**What to build:** After a new Item is saved, Claude Haiku 5.5 (claude-haiku-5-5) sets its Category and suggests Tags from the Tag list, without making the user wait.

**Blocked by:** 02, 07, 08

**Status:** blocked

**Your steps (never paste passwords, keys or tokens into a chat):**

- [ ] Create an Anthropic API key and buy credit
- [ ] Enter the key as a Worker secret yourself, and in your local secrets file for development

**Acceptance criteria:**

- [ ] Saving never waits on the model
- [ ] It runs once for a new Item; edits do not run it again
- [ ] It never overwrites a Category the user chose
- [ ] It applies up to 3 Tags from the list alongside the user's, and none if the list is empty
- [ ] A failure is retried once; after that the Item is left as it is
- [ ] The model can be swapped easily
- [ ] The API key is an encrypted Worker secret and is not committed
