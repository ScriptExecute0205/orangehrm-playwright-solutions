---
applyTo: 'tests/**/*.spec.ts'
---

- Import `test` and `expect` from '@fixtures/index'.
- Ask for pages and data through fixtures. Never write `new SomePage(page)` in a test, except for pages of a second user.
- Titles are `<ID> <what happens> @tag`.
- Use factories for data, MESSAGES for texts, and no fixed waits.
- After a change, prove it: check the new value on the screen, not only the green message.
