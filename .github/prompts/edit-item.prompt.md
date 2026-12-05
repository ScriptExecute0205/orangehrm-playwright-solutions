---
description: Add an edit test for a name-only admin item
---

Follow the playbook in [edit-name-only-item](../../docs/ai/edit-name-only-item.md) and the repository instructions.

Item: ${input:item:for example Job Category}
List route key: ${input:listRoute:for example jobCategories}
Add page fixture: ${input:addPage:for example addJobCategoryPage}
Scenario ID: ${input:id:for example ADMIN-17}

Create no new page class. Change existing files only where the playbook says, and touch only the lines needed. Show each changed file, and at the end list every locator or text I must verify in the browser.
