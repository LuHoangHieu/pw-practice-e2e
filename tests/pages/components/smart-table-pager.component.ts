import { type Locator } from '@playwright/test';

/**
 * Component object wrapping `ng2-smart-table-pager` navigation controls.
 */
export class SmartTablePagerComponent {
  readonly firstLink: Locator;
  readonly prevLink: Locator;
  readonly nextLink: Locator;
  readonly lastLink: Locator;
  readonly activePageItem: Locator;

  constructor(readonly root: Locator) {
    this.firstLink = root.getByRole('link', { name: 'First', exact: true });
    this.prevLink = root.getByRole('link', { name: 'Prev', exact: true });
    this.nextLink = root.getByRole('link', { name: 'Next', exact: true });
    this.lastLink = root.getByRole('link', { name: 'Last', exact: true });
    this.activePageItem = root.locator('li.page-item.active');
  }

  numberLink(pageNumber: number): Locator {
    return this.root.getByRole('link', { name: String(pageNumber), exact: true });
  }

  async goToPage(pageNumber: number): Promise<void> {
    await this.numberLink(pageNumber).click();
  }

  async goNext(): Promise<void> {
    await this.nextLink.click();
  }

  async goPrev(): Promise<void> {
    await this.prevLink.click();
  }

  async goFirst(): Promise<void> {
    await this.firstLink.click();
  }

  async goLast(): Promise<void> {
    await this.lastLink.click();
  }
}
