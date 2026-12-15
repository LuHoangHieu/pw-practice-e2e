import { expect, test } from '../../fixtures/test.fixture';

test.describe('Modal & Overlays - Dialog', () => {
  test.beforeEach(async ({ dialogPage }) => {
    await dialogPage.goto();
  });

  test('opens and dismisses component dialog', { tag: ['@smoke'] }, async ({ dialogPage }) => {
    await dialogPage.openDialogByButton('Open Dialog with component');
    await expect(dialogPage.dialogContainer).toBeVisible();
    await expect(dialogPage.dialogHeader).toHaveText(
      'This is a title passed to the dialog component',
    );

    await dialogPage.closeDialogWithButton('Dismiss Dialog');
    await expect(dialogPage.dialogContainer).toBeHidden();
  });

  test(
    'returns submitted name from dialog prompt and ignores cancel',
    { tag: ['@smoke'] },
    async ({ dialogPage }) => {
      const uniqueName = `Hieu_${Date.now()}`;

      await dialogPage.openDialogByButton('Enter Name');
      await dialogPage.cancelNamePrompt();
      await expect(dialogPage.dialogContainer).toBeHidden();
      await expect(dialogPage.returnedNamesList).toHaveCount(0);

      await dialogPage.openDialogByButton('Enter Name');
      await dialogPage.submitNamePrompt(uniqueName);
      await expect(dialogPage.dialogContainer).toBeHidden();
      await expect(dialogPage.returnedNamesList).toHaveText([uniqueName]);
    },
  );

  test(
    'respects Escape key closing configuration',
    { tag: ['@regression'] },
    async ({ dialogPage }) => {
      await dialogPage.openDialogByButton('Open Dialog with esc close');
      await expect(dialogPage.dialogContainer).toBeVisible();
      await dialogPage.pressEscape();
      await expect(dialogPage.dialogContainer).toBeHidden();

      await dialogPage.openDialogByButton('Open Dialog without esc close');
      await expect(dialogPage.dialogContainer).toBeVisible();
      await dialogPage.pressEscape();
      await expect(dialogPage.dialogContainer).toBeVisible();

      await dialogPage.closeDialogWithButton('Close Dialog');
      await expect(dialogPage.dialogContainer).toBeHidden();
    },
  );

  test(
    'respects backdrop click closing configuration',
    { tag: ['@regression'] },
    async ({ dialogPage }) => {
      await dialogPage.openDialogByButton('Open without backdrop click');
      await expect(dialogPage.dialogContainer).toBeVisible();

      await dialogPage.clickBackdrop();
      await expect(dialogPage.dialogContainer).toBeVisible();

      await dialogPage.closeDialogWithButton('Close Dialog');
      await expect(dialogPage.dialogContainer).toBeHidden();
    },
  );
});
