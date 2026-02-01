import React from 'react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render } from '@testing-library/react';
import todosReducer, { initialState } from '../features/todos/todo-slice';
import type { TodosState } from '../features/todos/types';

type Options = {
	preloadedTodos?: Partial<TodosState>;
};

export function renderWithStore(
	ui: React.ReactElement,
	{ preloadedTodos }: Options = {},
) {
	const store = configureStore({
		reducer: { todos: todosReducer },
		preloadedState: preloadedTodos
			? {
					todos: {
						...initialState,
						...preloadedTodos,
					},
				}
			: undefined,
	});

	return {
		store,
		...render(<Provider store={store}>{ui}</Provider>),
	};
}
