import { test as base } from '@playwright/test';
import { SmartTablePage } from '../pages/smart-table.page';

type Pages = {
  smartTablePage: SmartTablePage;
};

export const test = base.extend<Pages>({
  smartTablePage: async ({ page }, use) => {
    await use(new SmartTablePage(page));
  },
});

export { expect } from '@playwright/test';
