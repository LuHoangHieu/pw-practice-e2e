import { test, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';
import { SmartTablePagerComponent } from './components/smart-table-pager.component';

export type SmartTableColumn = 'ID' | 'First Name' | 'Last Name' | 'Username' | 'E-mail' | 'Age';

export interface SmartTableUser {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  email: string;
  age: string;
}

const FIELD_PLACEHOLDERS: Array<[keyof SmartTableUser, SmartTableColumn]> = [
  ['id', 'ID'],
  ['firstName', 'First Name'],
  ['lastName', 'Last Name'],
  ['username', 'Username'],
  ['email', 'E-mail'],
  ['age', 'Age'],
];

/**
 * Page object for `/pages/tables/smart-table` (`ng2-smart-table` in-memory CRUD table).
 */
export class SmartTablePage extends BasePage {
  readonly path = '/pages/tables/smart-table';
  readonly cardHeader: Locator;
  readonly table: Locator;
  readonly addButton: Locator;
  readonly filterRow: Locator;
  readonly createRow: Locator;
  readonly bodyRows: Locator;
  readonly pager: SmartTablePagerComponent;

  constructor(page: Page) {
    super(page);
    this.cardHeader = page.locator('nb-card-header');
    this.table = page.locator('ng2-smart-table table');
    this.addButton = this.table.locator('a.ng2-smart-action-add-add');
    this.filterRow = this.table.locator('thead tr.ng2-smart-filters');
    this.createRow = this.table.locator('thead tr:has(a.ng2-smart-action-add-create)');
    this.bodyRows = this.table.locator('tbody tr');
    this.pager = new SmartTablePagerComponent(page.locator('ng2-smart-table-pager'));
  }

  filterInput(column: SmartTableColumn): Locator {
    return this.filterRow.getByPlaceholder(column, { exact: true });
  }

  sortLink(column: SmartTableColumn): Locator {
    return this.table
      .locator('tr.ng2-smart-titles')
      .getByRole('link', { name: column, exact: true });
  }

  rowByText(text: string): Locator {
    return this.bodyRows.filter({ hasText: text });
  }

  rowAt(index: number): Locator {
    return this.bodyRows.nth(index);
  }

  rowCells(row: Locator): Locator {
    return row.locator('td:not(.ng2-smart-actions)');
  }

  async filterBy(column: SmartTableColumn, value: string): Promise<void> {
    await test.step(`Filter "${column}" by "${value}"`, async () => {
      await this.filterInput(column).fill(value);
    });
  }

  async clearFilter(column: SmartTableColumn): Promise<void> {
    await this.filterBy(column, '');
  }

  async sortBy(column: SmartTableColumn): Promise<void> {
    await test.step(`Sort by "${column}"`, async () => {
      await this.sortLink(column).click();
    });
  }

  async openCreateRow(): Promise<void> {
    await test.step('Open inline create row', async () => {
      await this.addButton.click();
    });
  }

  async fillRowInputs(container: Locator, user: Partial<SmartTableUser>): Promise<void> {
    for (const [key, placeholder] of FIELD_PLACEHOLDERS) {
      const value = user[key];
      if (value !== undefined) {
        await container.getByPlaceholder(placeholder, { exact: true }).fill(value);
      }
    }
  }

  async saveCreateRow(): Promise<void> {
    await this.createRow.locator('a.ng2-smart-action-add-create').click();
  }

  async cancelCreateRow(): Promise<void> {
    await this.createRow.locator('a.ng2-smart-action-add-cancel').click();
  }

  async addUser(user: Partial<SmartTableUser>): Promise<void> {
    await test.step('Add user via inline create row', async () => {
      await this.openCreateRow();
      await this.fillRowInputs(this.createRow, user);
      await this.saveCreateRow();
    });
  }

  async openEditRow(row: Locator): Promise<void> {
    await row.locator('a.ng2-smart-action-edit-edit').click();
  }

  async saveEditRow(row: Locator): Promise<void> {
    await row.locator('a.ng2-smart-action-edit-save').click();
  }

  async cancelEditRow(row: Locator): Promise<void> {
    await row.locator('a.ng2-smart-action-edit-cancel').click();
  }

  async editRow(row: Locator, updates: Partial<SmartTableUser>): Promise<void> {
    await test.step('Edit row inline', async () => {
      await this.openEditRow(row);
      await this.fillRowInputs(row, updates);
      await this.saveEditRow(row);
    });
  }

  /**
   * Clicks delete on a row and handles the native `window.confirm` dialog.
   * Returns the dialog message so specs can assert it explicitly.
   */
  async deleteRow(row: Locator, acceptDialog: boolean): Promise<string> {
    return await test.step(`Delete row (accept=${String(acceptDialog)})`, async () => {
      return await this.triggerDeleteDialog(row, acceptDialog);
    });
  }

  private async triggerDeleteDialog(row: Locator, acceptDialog: boolean): Promise<string> {
    const dialogPromise = this.page.waitForEvent('dialog');
    const clickPromise = row.locator('a.ng2-smart-action-delete-delete').click();
    const dialog = await dialogPromise;
    const dialogMessage = dialog.message();
    if (acceptDialog) {
      await dialog.accept();
    } else {
      await dialog.dismiss();
    }
    await clickPromise;
    return dialogMessage;
  }
}
