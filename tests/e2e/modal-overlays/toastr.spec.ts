import { expect, test } from '../../fixtures/test.fixture';

test.describe('Modal & Overlays - Toastr', () => {
  test.beforeEach(async ({ toastrPage }) => {
    await toastrPage.goto();
  });

  test(
    'displays configured toast with custom title, content, and status',
    { tag: ['@smoke'] },
    async ({ toastrPage }) => {
      const title = 'Deployment Ready';
      const content = 'All smoke checks passed';

      await toastrPage.configureToast({
        title,
        content,
        timeoutMs: '0',
        type: 'success',
      });
      await toastrPage.showToast();

      const toast = toastrPage.toastByContent(content);
      await expect(toast).toBeVisible();
      await expect(toast).toContainText(title);
      await expect(toast).toHaveClass(/status-success/);
    },
  );

  test(
    'dismisses persistent toast when clicked with Hide on click enabled',
    { tag: ['@regression'] },
    async ({ toastrPage }) => {
      const content = 'Click me to dismiss';

      await toastrPage.configureToast({
        title: 'Persistent Notice',
        content,
        timeoutMs: '0',
        hideOnClick: true,
      });
      await toastrPage.showToast();

      const toast = toastrPage.toastByContent(content);
      await expect(toast).toBeVisible();
      await toast.click();
      await expect(toast).toBeHidden();
    },
  );

  test(
    'keeps persistent toast visible on click when Hide on click is disabled',
    { tag: ['@regression'] },
    async ({ toastrPage }) => {
      const content = 'Should stay visible after click';

      await toastrPage.configureToast({
        position: 'bottom-left',
        title: 'Sticky Danger Toast',
        content,
        timeoutMs: '0',
        type: 'danger',
        hideOnClick: false,
      });

      await toastrPage.showToast();

      const toast = toastrPage.toastByContent(content);
      await expect(toast).toBeVisible();
      await expect(toast).toHaveClass(/status-danger/);

      await toast.click();
      await expect(toast).toBeVisible();
    },
  );
});
