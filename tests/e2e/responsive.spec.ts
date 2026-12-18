import { expect, test, type Page } from '@playwright/test';

const WIDTHS = [320, 768, 1024, 1440];
const DESIGNS = ['Aurora', 'Bosque', 'Neón'];
const MIN_TARGET = 44;

async function horizontalOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

async function box(page: Page, name: string) {
  const result = await page.getByRole('region', { name }).boundingBox();
  if (!result) throw new Error(`Region "${name}" is not visible`);
  return result;
}

for (const width of WIDTHS) {
  test.describe(`${width}px wide`, () => {
    test.use({ viewport: { width, height: 900 } });

    test('fits long texts in every design without horizontal scrolling', async ({ page }) => {
      await page.goto('/');
      await page.getByLabel('Destinatario').fill('A'.repeat(60));
      await page.getByLabel('Mensaje').fill('Supercalifragilístico'.repeat(30).slice(0, 500));

      const card = page.getByRole('article');
      for (const name of DESIGNS) {
        await page.getByRole('radio', { name }).check();
        await expect(
          page.getByRole('article', { name: `Tarjeta con diseño ${name}` }),
        ).toBeVisible();

        expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);

        const cardBox = await card.boundingBox();
        const messageBox = await card.getByText(/^Supercali/).boundingBox();
        expect(cardBox && messageBox).toBeTruthy();
        if (cardBox && messageBox) {
          expect(messageBox.x).toBeGreaterThanOrEqual(cardBox.x);
          expect(messageBox.x + messageBox.width).toBeLessThanOrEqual(cardBox.x + cardBox.width);
          expect(messageBox.y + messageBox.height).toBeLessThanOrEqual(cardBox.y + cardBox.height);
        }
      }
    });

    test(`uses ${width < 768 ? 'one column' : 'two columns'}`, async ({ page }) => {
      await page.goto('/');
      const editor = await box(page, 'Personaliza tu tarjeta');
      const preview = await box(page, 'Vista previa');

      if (width < 768) {
        expect(preview.y).toBeGreaterThanOrEqual(editor.y + editor.height);
        expect(Math.abs(preview.x - editor.x)).toBeLessThan(1);
      } else {
        expect(preview.x).toBeGreaterThanOrEqual(editor.x + editor.width);
        expect(Math.abs(preview.y - editor.y)).toBeLessThan(1);
      }
    });

    test('keeps every control at least 44 × 44 px', async ({ page }) => {
      await page.goto('/');
      // A radio's target is its whole label, which wraps the input.
      const targets = [
        ...(await page
          .locator('label')
          .filter({ has: page.getByRole('radio') })
          .all()),
        ...(await page.getByRole('textbox').all()),
      ];
      expect(targets).toHaveLength(5);
      for (const target of targets) {
        const targetBox = await target.boundingBox();
        expect(targetBox?.width).toBeGreaterThanOrEqual(MIN_TARGET);
        expect(targetBox?.height).toBeGreaterThanOrEqual(MIN_TARGET);
      }
    });

    test('keeps the card size stable while typing short texts', async ({ page }) => {
      await page.goto('/');
      const card = page.getByRole('article');
      const before = await card.boundingBox();

      await page.getByLabel('Destinatario').fill('Ana');
      await page.getByLabel('Mensaje').fill('Feliz Navidad y próspero año nuevo.');
      const after = await card.boundingBox();

      expect(after?.width).toBe(before?.width);
      expect(after?.height).toBe(before?.height);
      expect(after?.x).toBe(before?.x);
    });
  });
}

test('rearranges the layout when the device rotates without losing the content', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByLabel('Destinatario').fill('Leo');
  await page.getByLabel('Mensaje').fill('¡Que lo pases genial!');
  await page.getByRole('radio', { name: 'Neón' }).check();

  await page.setViewportSize({ width: 844, height: 390 });

  const editor = await box(page, 'Personaliza tu tarjeta');
  const preview = await box(page, 'Vista previa');
  expect(preview.x).toBeGreaterThanOrEqual(editor.x + editor.width);
  expect(await horizontalOverflow(page)).toBeLessThanOrEqual(0);
  await expect(page.getByLabel('Destinatario')).toHaveValue('Leo');
  await expect(page.getByLabel('Mensaje')).toHaveValue('¡Que lo pases genial!');
  await expect(page.getByRole('radio', { name: 'Neón' })).toBeChecked();
});
