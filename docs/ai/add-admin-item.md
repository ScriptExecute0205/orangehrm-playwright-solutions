# Playbook: add, table, edit and delete tests for a name-only admin item

Use it for items that have only a name: employment status, job category, pay grade (name step), and similar.

## Files that already exist (reuse them)

- `src/types/named-item.types.ts` (NamedItem) and `src/data/factories/named-item.factory.ts` (createNamedItem(prefix))
- `src/pages/item-list.page.ts` (ItemListPage: rowFor, edit, delete). Its constructor takes the page, the path, and an optional name label.
- `src/pages/base.page.ts`, `src/constants/routes.ts`, `src/constants/messages.ts`

## Steps

1. routes.ts: add the list route and the add route (if missing).
2. Add page: `src/pages/add-<item>.page.ts`. It extends BasePage, defines `path`, has `nameInput`, `saveButton`, and `async add<Item>({ name }: NamedItem)`.
3. Fixtures, in three places each:
   - `<item>ListPage`: `new ItemListPage(page, ROUTES.<listRoute>)`
   - `add<Item>Page`: the add page
   - `<item>` (data fixture): creates the item with createNamedItem, goes to the add page, saves it, waits for the list URL, then `use(item)`
4. Spec `tests/e2e/admin/<item>.spec.ts` with three tests: add (row visible in the table), edit (new name visible, old name hidden), delete (deleted message, row hidden).
5. Run: lint, typecheck, then the three tests with --headed.

## Rules for the AI

- Do not invent selectors, routes or message texts. Mark every guess with a comment `VERIFY`.
- Do not create a new type or factory for a name-only item.
- Keep each file small, and show what changed.

## Definition of done

`npm run lint` and `npm run typecheck` pass, the three tests pass, and the VERIFY list is empty.
