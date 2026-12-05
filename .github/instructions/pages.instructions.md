---
applyTo: 'src/pages/**/*.ts'
---

- One class per screen.
- A page with its own address extends BasePage and defines `path` from ROUTES. It has no constructor unless it needs an extra input, and then `super(page)` is the first line.
- A page reached by clicking extends nothing. Its constructor receives `page`, and its locators are created inside the constructor.
- Fixed elements are readonly properties. Elements that depend on a value are methods that return a Locator. User actions are async methods with verb names and one object as input.
- Never write `expect` in a page class.
