# Instructions for this repository

This is a Playwright and TypeScript test framework for an HR web application.

## Structure

- tests/e2e/<module>/*.spec.ts: tests. They only call page actions and fixtures, and contain no locators or URLs.
- src/pages: one class per screen. Pages with an address extend BasePage and define `path`. Pages reached by clicking extend nothing and have a constructor that receives `page`.
- src/components: reusable parts of a screen (sidebar, dropdown, form fields, toast).
- src/fixtures/base.fixture.ts: every new page class is added in three places: the import, the Fixtures type, and the base.extend entry.
- src/data/factories: faker based functions that return random valid data and accept `overrides`.
- src/types, src/enums, src/constants, src/utils: data shapes, fixed lists, routes and messages, helpers.
- Use the path aliases (@pages, @components, @fixtures, @data, @constants, @enums, @app-types, @utils), never long relative paths.

## Rules

- Every browser action uses await. Action methods are async and named with a verb.
- Never use waitForTimeout, force clicks, or console.log (use the logger).
- Assertions (expect) go in tests only, never in page classes.
- Locators in this order: getByRole, getByLabel, getByPlaceholder, getByText, then CSS. Find list items by unique text, never by position.
- No hardcoded data in tests: use factories, constants and env values.
- Test titles: `<ID> <what happens> @tag`, for example `PIM-03 search an employee by name @smoke`.
- Each test creates its own data and works alone.

## When asked to write code

- Follow the existing files in the same folder as a model.
- Do not invent locators or URLs: say which ones must be checked in the browser.
- Keep answers small and explain which files change.
