import { test as base } from '@playwright/test';
import { DatepickerPage } from '../pages/datepicker.page';
import { DialogPage } from '../pages/dialog.page';
import { SmartTablePage } from '../pages/smart-table.page';
import { ToastrPage } from '../pages/toastr.page';

type Pages = {
  datepickerPage: DatepickerPage;
  dialogPage: DialogPage;
  smartTablePage: SmartTablePage;
  toastrPage: ToastrPage;
};

export const test = base.extend<Pages>({
  datepickerPage: async ({ page }, use) => {
    await use(new DatepickerPage(page));
  },
  dialogPage: async ({ page }, use) => {
    await use(new DialogPage(page));
  },
  smartTablePage: async ({ page }, use) => {
    await use(new SmartTablePage(page));
  },
  toastrPage: async ({ page }, use) => {
    await use(new ToastrPage(page));
  },
});

export { expect } from '@playwright/test';
