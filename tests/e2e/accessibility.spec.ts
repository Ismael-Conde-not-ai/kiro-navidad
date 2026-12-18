import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';

const DESIGNS = ['Aurora', 'Bosque', 'Neón'];
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function fillCard(page: Page) {
  await page.getByLabel('Destinatario').fill('Ana');
  await page.getByLabel('Mensaje').fill('Felices fiestas\ny próspero año nuevo');
}

async function outline(locator: Locator) {
  return locator.evaluate((element) => {
    const style = getComputedStyle(element);
    return { style: style.outlineStyle, width: parseFloat(style.outlineWidth) };
  });
}

for (const name of DESIGNS) {
  test(`${name}: no WCAG 2.2 A/AA violations detected by axe`, async ({ page }) => {
    await page.goto('/');
    await fillCard(page);
    await page.getByRole('radio', { name }).check();
    await expect(page.getByRole('article', { name: `Tarjeta con diseño ${name}` })).toBeVisible();

    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

    expect(results.violations).toEqual([]);
  });

  test(`${name}: keyboard focus is clearly visible`, async ({ page }) => {
    await page.goto('/');
    await page.getByRole('radio', { name }).check();

    const radio = page.getByRole('radio', { name });
    await radio.focus();
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowRight');
    await expect(radio).toBeFocused();
    const option = page.locator('label').filter({ has: radio });
    const optionOutline = await outline(option);
    expect(optionOutline.style).toBe('solid');
    expect(optionOutline.width).toBeGreaterThanOrEqual(2);

    for (const label of ['Destinatario', 'Mensaje']) {
      const field = page.getByLabel(label);
      await field.focus();
      const fieldOutline = await outline(field);
      expect(fieldOutline.style).toBe('solid');
      expect(fieldOutline.width).toBeGreaterThanOrEqual(2);
    }
  });
}

test('the whole card can be created with the keyboard only', async ({ page }) => {
  await page.goto('/');

  await page.keyboard.press('Tab');
  await expect(page.getByRole('radio', { name: 'Aurora' })).toBeFocused();

  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Bosque' })).toBeChecked();
  await page.keyboard.press('ArrowDown');
  await expect(page.getByRole('radio', { name: 'Neón' })).toBeChecked();
  await expect(page.getByRole('article', { name: 'Tarjeta con diseño Neón' })).toBeVisible();

  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Destinatario')).toBeFocused();
  await page.keyboard.type('Ana');
  await page.keyboard.press('Enter');

  await page.keyboard.press('Tab');
  await expect(page.getByLabel('Mensaje')).toBeFocused();
  await page.keyboard.type('Hola');

  const card = page.getByRole('article');
  await expect(card.getByRole('heading', { level: 3 })).toHaveText('Ana');
  await expect(card).toContainText('Hola');
});

test.describe('with reduced motion requested', () => {
  test.use({ reducedMotion: 'reduce' });

  test('runs no decorative animations in any design', async ({ page }) => {
    await page.goto('/');
    for (const name of DESIGNS) {
      await page.getByRole('radio', { name }).check();
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    }
  });
});

test.describe('without a motion preference', () => {
  test.use({ reducedMotion: 'no-preference' });

  test('animates the decoration', async ({ page }) => {
    await page.goto('/');
    expect(await page.evaluate(() => document.getAnimations().length)).toBeGreaterThan(0);
  });
});
