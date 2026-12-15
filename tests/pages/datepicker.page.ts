import { test, type Locator, type Page } from '@playwright/test';
import { BasePage } from './base.page';

/**
 * Page object for `/pages/forms/datepicker`.
 */
export class DatepickerPage extends BasePage {
  readonly path = '/pages/forms/datepicker';
  readonly commonInput: Locator;
  readonly rangeInput: Locator;
  readonly minMaxInput: Locator;
  readonly calendarHeaderButton: Locator;
  readonly prevMonthButton: Locator;
  readonly nextMonthButton: Locator;
  readonly enabledDayCells: Locator;
  readonly disabledDayCells: Locator;

  constructor(page: Page) {
    super(page);
    this.commonInput = page.getByPlaceholder('Form Picker', { exact: true });
    this.rangeInput = page.getByPlaceholder('Range Picker', { exact: true });
    this.minMaxInput = page.getByPlaceholder('Min Max Picker', { exact: true });
    this.calendarHeaderButton = page.locator('nb-calendar-view-mode button');
    this.prevMonthButton = page.locator('nb-calendar-pageable-navigation button.prev-month');
    this.nextMonthButton = page.locator('nb-calendar-pageable-navigation button.next-month');
    this.enabledDayCells = page.locator(
      'nb-calendar-day-cell:not(.bounding-month):not(.disabled), nb-calendar-range-day-cell:not(.bounding-month):not(.disabled)',
    );
    this.disabledDayCells = page.locator('nb-calendar-day-cell.disabled');
  }

  async openCommonPicker(): Promise<void> {
    await test.step('Open Common Datepicker', async () => {
      await this.commonInput.click();
    });
  }

  async openRangePicker(): Promise<void> {
    await test.step('Open Datepicker With Range', async () => {
      await this.rangeInput.click();
    });
  }

  async openMinMaxPicker(): Promise<void> {
    await test.step('Open Datepicker With Min/Max', async () => {
      await this.minMaxInput.click();
    });
  }

  async goToNextMonth(): Promise<void> {
    await this.nextMonthButton.click();
  }

  async goToPrevMonth(): Promise<void> {
    await this.prevMonthButton.click();
  }

  dayCell(day: number): Locator {
    return this.enabledDayCells.filter({ hasText: new RegExp(`^\\s*${day}\\s*$`) });
  }

  async selectDay(day: number): Promise<void> {
    await test.step(`Select day ${day}`, async () => {
      await this.dayCell(day).click();
    });
  }
}
