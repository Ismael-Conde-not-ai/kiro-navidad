import { expect, test } from '@playwright/test';

const STORAGE_KEY = 'tarjeta-navidad:state';

test('creates a card, changes the design and restores it after reloading', async ({ page }) => {
  await page.goto('/');

  const card = page.getByRole('article');
  await expect(page.getByRole('radio', { name: 'Aurora' })).toBeChecked();
  await expect(card).toContainText('Para ti');
  await expect(card).toContainText('¡Feliz Navidad!');

  await page.getByLabel('Destinatario').fill('Querida abuela');
  await page.getByLabel('Mensaje').fill('Gracias por todo.\nTe quiero mucho.');
  await page.getByText('Bosque', { exact: true }).click();

  await expect(page.getByRole('article', { name: 'Tarjeta con diseño Bosque' })).toBeVisible();
  await expect(card.getByRole('heading', { level: 3 })).toHaveText('Querida abuela');
  // innerText reflects the rendered layout, so this proves the line break is visible.
  const renderedMessage = await card.getByText('Gracias por todo.').innerText();
  expect(renderedMessage).toBe('Gracias por todo.\nTe quiero mucho.');

  await page.reload();

  await expect(page.getByRole('radio', { name: 'Bosque' })).toBeChecked();
  await expect(page.getByLabel('Destinatario')).toHaveValue('Querida abuela');
  await expect(page.getByLabel('Mensaje')).toHaveValue('Gracias por todo.\nTe quiero mucho.');
  await expect(card.getByRole('heading', { level: 3 })).toHaveText('Querida abuela');
});

test('discards invalid stored data and starts from the defaults', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(
    (key) => localStorage.setItem(key, '{"version":1,"designId":"retro","recipient":"x"'),
    STORAGE_KEY,
  );

  await page.reload();

  await expect(page.getByRole('radio', { name: 'Aurora' })).toBeChecked();
  await expect(page.getByLabel('Destinatario')).toHaveValue('');
  await expect(page.getByLabel('Mensaje')).toHaveValue('');
  await expect(page.getByRole('article')).toContainText('Para ti');
});

test('treats typed HTML as plain text', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Mensaje').fill('<img src=x onerror="document.title=1"><b>hola</b>');

  const card = page.getByRole('article');
  await expect(card).toContainText('<b>hola</b>');
  await expect(card.locator('img, b')).toHaveCount(0);
  await expect(page).toHaveTitle('Tarjeta de Navidad');
});

test('keeps the card data on the device under the production security policy', async ({
  page,
  baseURL,
}) => {
  const origin = new URL(baseURL ?? '').origin;
  const foreignRequests: string[] = [];
  const consoleErrors: string[] = [];
  page.on('request', (request) => {
    if (new URL(request.url()).origin !== origin) foreignRequests.push(request.url());
  });
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });

  const response = await page.goto('/');
  expect(response?.headers()['content-security-policy']).toContain("default-src 'self'");
  expect(response?.headers()['content-security-policy']).toContain("style-src 'self'");

  await page.getByLabel('Destinatario').fill('Ana');
  await page.getByLabel('Mensaje').fill('Felices fiestas');
  await page.getByRole('radio', { name: 'Neón' }).check();
  await expect(page.getByRole('article', { name: 'Tarjeta con diseño Neón' })).toBeVisible();

  expect(foreignRequests).toEqual([]);
  // A CSP violation (for example an inline style) is reported as a console error.
  expect(consoleErrors).toEqual([]);
});
