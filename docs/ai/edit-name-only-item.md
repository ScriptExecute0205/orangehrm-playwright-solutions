# Playbook: edit test for a name-only item

For items with a list page and an edit icon in each row, such as employment status, job category and pay grade.

## Reuse, do not rewrite

- `src/pages/item-list.page.ts` (ItemListPage): rowFor, edit(name, newName), delete(name)
- `src/data/factories/named-item.factory.ts` (createNamedItem)
- The add page of the item, and its routes

## Steps

1. Fixtures (three places each): `<item>ListPage` = new ItemListPage(page, ROUTES.<listRoute>), and a data fixture `<item>` that creates one item through its add page and waits for the next URL.
2. Add one test to the item's spec: go to the list, edit the item, check the updated message, open the list again, check the new name is visible and the old name is hidden.
3. Run lint, the type check, and the test with --headed.

## Rules

- Change no existing file except the lines named above.
- Do not invent selectors or texts. Mark guesses with VERIFY.

## Done when

Lint and the type check pass, the test passes, and no VERIFY is left.
