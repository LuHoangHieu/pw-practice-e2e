import { expect, test } from '../../fixtures/test.fixture';
import { createUniqueUser } from '../../data/smart-table.data';

test.describe('Smart Table', () => {
  test.beforeEach(async ({ smartTablePage }) => {
    await smartTablePage.goto();
  });

  test(
    'displays 10 rows and pagination on initial load',
    { tag: ['@smoke'] },
    async ({ smartTablePage }) => {
      await expect(smartTablePage.cardHeader).toHaveText('Smart Table');
      await expect(smartTablePage.bodyRows).toHaveCount(10);
      await expect(smartTablePage.rowCells(smartTablePage.rowAt(0))).toHaveCount(6);
      await expect(smartTablePage.pager.root).toBeVisible();
      await expect(smartTablePage.pager.activePageItem).toContainText('1');
    },
  );

  test(
    'adds a new user and supports cancelling inline creation',
    { tag: ['@smoke'] },
    async ({ smartTablePage }) => {
      const user = createUniqueUser();

      await smartTablePage.openCreateRow();
      await smartTablePage.fillRowInputs(smartTablePage.createRow, user);
      await smartTablePage.cancelCreateRow();
      await expect(smartTablePage.rowByText(user.email)).toHaveCount(0);

      await smartTablePage.addUser(user);
      const createdRow = smartTablePage.rowAt(0);
      await expect(smartTablePage.rowCells(createdRow)).toHaveText([
        user.id,
        user.firstName,
        user.lastName,
        user.username,
        user.email,
        user.age,
      ]);
    },
  );

  test(
    'edits an existing row inline and supports cancelling',
    { tag: ['@smoke'] },
    async ({ smartTablePage }) => {
      const firstRow = smartTablePage.rowAt(0);

      await smartTablePage.openEditRow(firstRow);
      await smartTablePage.fillRowInputs(firstRow, { firstName: 'CancelledName' });
      await smartTablePage.cancelEditRow(firstRow);
      await expect(smartTablePage.rowCells(firstRow).nth(1)).toHaveText('Mark');

      await smartTablePage.editRow(firstRow, { firstName: 'UpdatedMark', age: '35' });
      await expect(smartTablePage.rowCells(firstRow).nth(1)).toHaveText('UpdatedMark');
      await expect(smartTablePage.rowCells(firstRow).nth(5)).toHaveText('35');
    },
  );

  test(
    'handles delete confirmation dialog on cancel and accept',
    { tag: ['@smoke'] },
    async ({ smartTablePage }) => {
      const targetRow = smartTablePage.rowByText('mdo@gmail.com');

      const cancelMsg = await smartTablePage.deleteRow(targetRow, false);
      expect(cancelMsg).toBe('Are you sure you want to delete?');
      await expect(smartTablePage.rowByText('mdo@gmail.com')).toHaveCount(1);

      const acceptMsg = await smartTablePage.deleteRow(targetRow, true);
      expect(acceptMsg).toBe('Are you sure you want to delete?');
      await expect(smartTablePage.rowByText('mdo@gmail.com')).toHaveCount(0);
    },
  );

  test(
    'filters by single and multiple columns and shows empty state',
    { tag: ['@regression'] },
    async ({ smartTablePage }) => {
      await smartTablePage.filterBy('First Name', 'Mark');
      await expect(smartTablePage.bodyRows).toHaveCount(2);

      await smartTablePage.filterBy('Age', '28');
      await expect(smartTablePage.bodyRows).toHaveCount(1);
      await expect(smartTablePage.rowByText('mdo@gmail.com')).toHaveCount(1);

      await smartTablePage.filterBy('Age', '999');
      await expect(smartTablePage.bodyRows).toHaveCount(1);
      await expect(smartTablePage.bodyRows.first()).toContainText('No data found');

      await smartTablePage.clearFilter('Age');
      await smartTablePage.clearFilter('First Name');
      await expect(smartTablePage.bodyRows).toHaveCount(10);
    },
  );

  test(
    'sorts by ID and navigates across pagination controls',
    { tag: ['@regression'] },
    async ({ smartTablePage }) => {
      // First click sorts ascending (1..60), second click toggles descending (60..1)
      await smartTablePage.sortBy('ID');
      await expect(smartTablePage.rowCells(smartTablePage.rowAt(0)).first()).toHaveText('1');

      await smartTablePage.sortBy('ID');
      await expect(smartTablePage.rowCells(smartTablePage.rowAt(0)).first()).toHaveText('60');

      await smartTablePage.sortBy('ID');
      await expect(smartTablePage.rowCells(smartTablePage.rowAt(0)).first()).toHaveText('1');

      await smartTablePage.pager.goNext();
      await expect(smartTablePage.pager.activePageItem).toContainText('2');
      await expect(smartTablePage.rowCells(smartTablePage.rowAt(0)).first()).toHaveText('11');

      await smartTablePage.pager.goLast();
      await expect(smartTablePage.pager.activePageItem).toContainText('6');

      await smartTablePage.pager.goFirst();
      await expect(smartTablePage.pager.activePageItem).toContainText('1');
    },
  );

  test(
    'resets in-memory changes after browser reload',
    { tag: ['@regression'] },
    async ({ page, smartTablePage }) => {
      const user = createUniqueUser();

      await smartTablePage.addUser(user);
      await expect(smartTablePage.rowByText(user.email)).toHaveCount(1);

      await page.reload({ waitUntil: 'domcontentloaded' });
      await expect(smartTablePage.rowByText(user.email)).toHaveCount(0);
      await expect(smartTablePage.bodyRows).toHaveCount(10);
    },
  );
});
