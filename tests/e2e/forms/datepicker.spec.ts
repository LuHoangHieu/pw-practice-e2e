import { expect, test } from '../../fixtures/test.fixture';

test.describe('Forms - Datepicker', () => {
  test.beforeEach(async ({ datepickerPage }) => {
    await datepickerPage.goto();
  });

  test(
    'selects a date in Common Datepicker after navigating to next month',
    { tag: ['@smoke'] },
    async ({ datepickerPage }) => {
      await datepickerPage.openCommonPicker();
      await expect(datepickerPage.calendarHeaderButton).toBeVisible();

      await datepickerPage.goToNextMonth();
      await datepickerPage.selectDay(15);

      await expect(datepickerPage.calendarHeaderButton).toBeHidden();
      await expect(datepickerPage.commonInput).toHaveValue(/^[A-Z][a-z]{2} 15, \d{4}$/);
    },
  );

  test(
    'selects a start and end date in Datepicker With Range',
    { tag: ['@regression'] },
    async ({ datepickerPage }) => {
      await datepickerPage.openRangePicker();
      await expect(datepickerPage.calendarHeaderButton).toBeVisible();

      await datepickerPage.selectDay(10);
      await datepickerPage.selectDay(15);

      await expect(datepickerPage.calendarHeaderButton).toBeHidden();
      await expect(datepickerPage.rangeInput).toHaveValue(
        /^[A-Z][a-z]{2} 10, \d{4} - [A-Z][a-z]{2} 15, \d{4}$/,
      );
    },
  );

  test(
    'disables out-of-range dates in Datepicker With Min/Max Values',
    { tag: ['@regression'] },
    async ({ datepickerPage }) => {
      await datepickerPage.openMinMaxPicker();
      await expect(datepickerPage.calendarHeaderButton).toBeVisible();

      // Min/max picker restricts selection to +/-5 days from today, leaving other month days disabled
      const disabledCount = await datepickerPage.disabledDayCells.count();
      expect(disabledCount).toBeGreaterThan(0);
    },
  );
});
