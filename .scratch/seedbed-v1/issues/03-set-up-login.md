# 03: Set up Login

**What to build:** Only allowed email addresses can open the app. Cloudflare Access emails them a one-time code; there is no app password.

**Blocked by:** 02

**Status:** blocked

**Your steps (never paste passwords, keys or tokens into a chat):**

- [ ] Configure Cloudflare Access with the allowed email addresses (the partner is added by their own address)

**Acceptance criteria:**

- [ ] An allowed address receives a code and gets in
- [ ] An address that is neither yours nor your partner's is refused
- [ ] Sessions last at most one month
- [ ] The API cannot be reached without logging in, on any address the app is served from
