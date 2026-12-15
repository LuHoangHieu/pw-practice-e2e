import { test, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page object for `/pages/modal-overlays/dialog`.
 */
export class DialogPage extends BasePage {
  readonly path = '/pages/modal-overlays/dialog';
  readonly dialogContainer: Locator;
  readonly dialogHeader: Locator;
  readonly dialogBody: Locator;
  readonly nameInput: Locator;
  readonly backdrop: Locator;
  readonly returnedNamesList: Locator;

  constructor(page: Page) {
    super(page);
    this.dialogContainer = page.locator('nb-dialog-container');
    this.dialogHeader = this.dialogContainer.locator('nb-card-header');
    this.dialogBody = this.dialogContainer.locator('nb-card-body');
    this.nameInput = this.dialogContainer.getByPlaceholder('Name', { exact: true });
    this.backdrop = page.locator('.cdk-overlay-backdrop');
    this.returnedNamesList = page
      .locator('nb-card', { hasText: 'Return Result From Dialog' })
      .locator('ul li');
  }

  async openDialogByButton(buttonName: string): Promise<void> {
    await test.step(`Open dialog via "${buttonName}"`, async () => {
      await this.page.getByRole('button', { name: buttonName, exact: true }).click();
    });
  }

  async closeDialogWithButton(buttonName: string): Promise<void> {
    await test.step(`Close dialog via "${buttonName}"`, async () => {
      await this.dialogContainer.getByRole('button', { name: buttonName, exact: true }).click();
    });
  }

  async submitNamePrompt(name: string): Promise<void> {
    await test.step(`Submit name "${name}" in dialog prompt`, async () => {
      await this.nameInput.fill(name);
      await this.closeDialogWithButton('Submit');
    });
  }

  async cancelNamePrompt(): Promise<void> {
    await this.closeDialogWithButton('Cancel');
  }

  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }

  async clickBackdrop(): Promise<void> {
    await this.backdrop.click({ position: { x: 10, y: 10 } });
  }
}
