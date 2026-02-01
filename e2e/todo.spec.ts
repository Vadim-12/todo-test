import { test, expect } from '@playwright/test';

test('user can add and complete todo', async ({ page }) => {
	await page.goto('http://localhost:5173');

	const input = page.getByPlaceholder('Новая задача…');
	await input.fill('Купить хлеб');
	await input.press('Enter');

	const todo = page.getByText('Купить хлеб');
	await expect(todo).toBeVisible();

	const item = todo.locator('..').locator('..');
	const checkbox = item.getByLabel('toggle');
	await checkbox.check();

	await expect(todo).toHaveClass(/line-through/);
});

test('user can reorder todos', async ({ page }) => {
	await page.goto('http://localhost:5173');

	await page.fill('input', 'Первый');
	await page.press('input', 'Enter');

	await page.fill('input', 'Второй');
	await page.press('input', 'Enter');

	const first = page.getByText('Первый');
	const second = page.getByText('Второй');

	await first.dragTo(second);

	const items = page.locator('[aria-label="drag-handle"]');
	await expect(items.nth(0).locator('..')).toContainText('Второй');
});
