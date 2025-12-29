import { test, expect } from '@playwright/test';

test('Check my feed', async ({ page }) => {
await page.goto('https://realworld.qa.guru/');
await page.getByRole('link', { name: ' Login' }).click();
await page.getByRole('textbox', { name: 'Email' }).fill('napishi_antonu@mail.ru');
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('pushkad44');
await page.getByRole('button', { name: 'Login' }).click();
await page.getByText('Anton').click();
await page.getByRole('link', { name: ' Profile' }).click();
await expect(page.locator('h1')).toContainText('С Новым 2026 годом! 🎄✨');
});


test('Create feed', async ({ page }) => {
await page.goto('https://realworld.qa.guru/');
await page.getByRole('link', { name: ' Login' }).click();
await page.getByRole('textbox', { name: 'Email' }).fill('napishi_antonu@mail.ru');
await page.getByRole('textbox', { name: 'Password' }).click();
await page.getByRole('textbox', { name: 'Password' }).fill('pushkad44');
await page.getByRole('button', { name: 'Login' }).click();
await page.getByText('Anton').click();
await page.getByRole('link', { name: ' Profile' }).click();
await expect(page.locator('h1')).toContainText('С Новым 2026 годом! 🎄✨');
});