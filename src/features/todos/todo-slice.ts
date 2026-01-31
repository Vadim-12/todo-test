import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Filter, Todo, TodoId } from './types';

type TodosState = {
	items: Todo[];
	filter: Filter;
};

const initialState: TodosState = {
	items: [],
	filter: 'all',
};

export const todosSlice = createSlice({
	name: 'todos',
	initialState,
	reducers: {
		setTodos(state, action: PayloadAction<Todo[]>) {
			state.items = action.payload;
		},
		addTodo(state, action: PayloadAction<Todo>) {
			state.items.unshift(action.payload);
		},
		toggleTodo(state, action: PayloadAction<{ id: TodoId }>) {
			const t = state.items.find((x) => x.id === action.payload.id);
			if (t) t.completed = !t.completed;
		},
		deleteTodo(state, action: PayloadAction<{ id: TodoId }>) {
			state.items = state.items.filter((x) => x.id !== action.payload.id);
		},
		editTodo(state, action: PayloadAction<{ id: TodoId; title: string }>) {
			const t = state.items.find((x) => x.id === action.payload.id);
			if (t) t.title = action.payload.title;
		},
		setFilter(state, action: PayloadAction<Filter>) {
			state.filter = action.payload;
		},
		reorderTodos(
			state,
			action: PayloadAction<{ activeId: TodoId; overId: TodoId }>,
		) {
			const { activeId, overId } = action.payload;
			const from = state.items.findIndex((t) => t.id === activeId);
			const to = state.items.findIndex((t) => t.id === overId);
			if (from === -1 || to === -1 || from === to) return;

			const [moved] = state.items.splice(from, 1);
			state.items.splice(to, 0, moved);
		},
		clearCompleted(state) {
			state.items = state.items.filter((t) => !t.completed);
		},
	},
});

export const {
	setTodos,
	addTodo,
	toggleTodo,
	deleteTodo,
	editTodo,
	setFilter,
	reorderTodos,
	clearCompleted,
} = todosSlice.actions;

export default todosSlice.reducer;
