import { describe, it, expect } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { TodoInput } from './TodoInput';
import { renderWithStore } from '../../../test/renderWithStore';

describe('TodoInput', () => {
	it('adds todo on submit', async () => {
		const user = userEvent.setup();
		const { store } = renderWithStore(<TodoInput />);

		const input = screen.getByPlaceholderText('Новая задача…');
		await user.type(input, 'Купить хлеб');
		await user.click(screen.getByRole('button', { name: 'Добавить' }));

		const state = store.getState();
		expect(state.todos.items).toHaveLength(1);
		expect(state.todos.items[0].title).toBe('Купить хлеб');
	});
});
