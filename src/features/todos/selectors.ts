import type { RootState } from '../../app/store';

export const selectTodosState = (s: RootState) => s.todos;

export const selectVisibleTodos = (s: RootState) => {
	const { items, filter } = s.todos;

	switch (filter) {
		case 'active':
			return items.filter((t) => !t.completed);
		case 'completed':
			return items.filter((t) => t.completed);
		default:
			return items;
	}
};
