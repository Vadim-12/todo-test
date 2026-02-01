import { describe, it, expect } from 'vitest';
import { selectVisibleTodos } from './selectors';
import type { RootState } from '../../app/store';

const makeState = (filter: 'all' | 'active' | 'completed'): RootState =>
	({
		todos: {
			filter,
			items: [
				{ id: '1', title: 'A', completed: false, createdAt: 1 },
				{ id: '2', title: 'B', completed: true, createdAt: 2 },
			],
		},
	}) as RootState;

describe('selectors', () => {
	it('all', () => {
		expect(selectVisibleTodos(makeState('all')).map((t) => t.id)).toEqual([
			'1',
			'2',
		]);
	});

	it('active', () => {
		expect(selectVisibleTodos(makeState('active')).map((t) => t.id)).toEqual([
			'1',
		]);
	});

	it('completed', () => {
		expect(selectVisibleTodos(makeState('completed')).map((t) => t.id)).toEqual(
			['2'],
		);
	});
});
