import { test, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

export type ToastPosition =
  | 'top-right'
  | 'top-left'
  | 'bottom-left'
  | 'bottom-right'
  | 'top-end'
  | 'top-start'
  | 'bottom-end'
  | 'bottom-start';

export type ToastType = 'primary' | 'success' | 'info' | 'warning' | 'danger';

export interface ToastConfigOptions {
  position?: ToastPosition;
  title?: string;
  content?: string;
  timeoutMs?: string;
  type?: ToastType;
  hideOnClick?: boolean;
  preventDuplicates?: boolean;
  hasIcon?: boolean;
}

/**
 * Page object for `/pages/modal-overlays/toastr`.
 */
export class ToastrPage extends BasePage {
  readonly path = '/pages/modal-overlays/toastr';
  readonly configCard: Locator;
  readonly positionSelect: Locator;
  readonly typeSelect: Locator;
  readonly titleInput: Locator;
  readonly contentInput: Locator;
  readonly timeoutInput: Locator;
  readonly showToastButton: Locator;
  readonly randomToastButton: Locator;
  readonly toasts: Locator;

  constructor(page: Page) {
    super(page);
    this.configCard = page.locator('nb-card', { hasText: 'Toaster configuration' });
    this.positionSelect = this.configCard.locator('nb-select').nth(0);
    this.typeSelect = this.configCard.locator('nb-select').nth(1);
    this.titleInput = this.configCard.locator('input[name="title"]');
    this.contentInput = this.configCard.locator('input[name="content"]');
    this.timeoutInput = this.configCard.locator('input[name="timeout"]');
    this.showToastButton = page.getByRole('button', { name: 'Show toast', exact: true });
    this.randomToastButton = page.getByRole('button', { name: 'Random toast', exact: true });
    this.toasts = page.locator('nb-toastr-container nb-toast');
  }

  toastByContent(content: string): Locator {
    return this.toasts.filter({ hasText: content });
  }

  async selectPosition(position: ToastPosition): Promise<void> {
    await this.positionSelect.click();
    await this.page
      .locator('nb-option')
      .filter({ hasText: new RegExp(`^\\s*${position}\\s*$`, 'i') })
      .click();
  }

  async selectToastType(type: ToastType): Promise<void> {
    await this.typeSelect.click();
    await this.page
      .locator('nb-option')
      .filter({ hasText: new RegExp(`^\\s*${type}\\s*$`, 'i') })
      .click();
  }

  async setCheckbox(label: string, checked: boolean): Promise<void> {
    const checkbox = this.configCard.getByRole('checkbox', { name: label, exact: true });
    const isChecked = await checkbox.isChecked();
    if (isChecked !== checked) {
      await this.configCard
        .locator('nb-checkbox')
        .filter({ hasText: new RegExp(`^\\s*${label}\\s*$`, 'i') })
        .click();
    }
  }

  async configureToast(options: ToastConfigOptions): Promise<void> {
    await test.step('Configure toast options', async () => {
      await this.applyToastOptions(options);
    });
  }

  private async applyToastOptions(options: ToastConfigOptions): Promise<void> {
    if (options.position !== undefined) {
      await this.selectPosition(options.position);
    }
    if (options.title !== undefined) {
      await this.titleInput.fill(options.title);
    }
    if (options.content !== undefined) {
      await this.contentInput.fill(options.content);
    }
    if (options.timeoutMs !== undefined) {
      await this.timeoutInput.fill(options.timeoutMs);
    }
    if (options.type !== undefined) {
      await this.selectToastType(options.type);
    }
    if (options.hideOnClick !== undefined) {
      await this.setCheckbox('Hide on click', options.hideOnClick);
    }
    if (options.preventDuplicates !== undefined) {
      await this.setCheckbox('Prevent arising of duplicate toast', options.preventDuplicates);
    }
    if (options.hasIcon !== undefined) {
      await this.setCheckbox('Show toast with icon', options.hasIcon);
    }
  }

  async showToast(): Promise<void> {
    await test.step('Show configured toast', async () => {
      await this.showToastButton.click();
    });
  }

  async showRandomToast(): Promise<void> {
    await this.randomToastButton.click();
  }
}
