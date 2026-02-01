import { describe, it, expect } from 'vitest';
import todosReducer, {
	addTodo,
	toggleTodo,
	editTodo,
	deleteTodo,
	reorderTodos,
	setFilter,
	clearCompleted,
} from './todo-slice';
import type { TodosState } from './types';

const baseState = (over?: Partial<TodosState>): TodosState => ({
	filter: 'all',
	items: [],
	...over,
});

describe('todos slice', () => {
	it('adds todo', () => {
		const state = baseState();
		const next = todosReducer(
			state,
			addTodo({ id: '1', title: 'A', completed: false, createdAt: 1 }),
		);

		expect(next.items).toHaveLength(1);
		expect(next.items[0].title).toBe('A');
	});

	it('toggles todo', () => {
		const state = baseState({
			items: [{ id: '1', title: 'A', completed: false, createdAt: 1 }],
		});
		const next = todosReducer(state, toggleTodo({ id: '1' }));
		expect(next.items[0].completed).toBe(true);
	});

	it('edits todo', () => {
		const state = baseState({
			items: [{ id: '1', title: 'A', completed: false, createdAt: 1 }],
		});
		const next = todosReducer(state, editTodo({ id: '1', title: 'B' }));
		expect(next.items[0].title).toBe('B');
	});

	it('deletes todo', () => {
		const state = baseState({
			items: [
				{ id: '1', title: 'A', completed: false, createdAt: 1 },
				{ id: '2', title: 'B', completed: false, createdAt: 2 },
			],
		});
		const next = todosReducer(state, deleteTodo({ id: '1' }));
		expect(next.items.map((x) => x.id)).toEqual(['2']);
	});

	it('reorders todos (DnD)', () => {
		const state = baseState({
			items: [
				{ id: 'a', title: 'A', completed: false, createdAt: 1 },
				{ id: 'b', title: 'B', completed: false, createdAt: 2 },
				{ id: 'c', title: 'C', completed: false, createdAt: 3 },
			],
		});

		const next = todosReducer(
			state,
			reorderTodos({ activeId: 'c', overId: 'a' }),
		);
		expect(next.items.map((x) => x.id)).toEqual(['c', 'a', 'b']);
	});

	it('sets filter', () => {
		const state = baseState({ filter: 'all' });
		const next = todosReducer(state, setFilter('completed'));
		expect(next.filter).toBe('completed');
	});

	it('clears completed', () => {
		const state = baseState({
			items: [
				{ id: '1', title: 'A', completed: true, createdAt: 1 },
				{ id: '2', title: 'B', completed: false, createdAt: 2 },
			],
		});
		const next = todosReducer(state, clearCompleted());
		expect(next.items.map((x) => x.id)).toEqual(['2']);
	});
});
