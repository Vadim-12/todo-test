import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';

import { store } from './app/store';
import App from './App';

import { setTodos } from './features/todos/todo-slice';
import type { Todo } from './features/todos/types';
import { loadJson, saveJson } from './shared/lib/storage';

const LS_KEY = 'todos_state_v1';

type PersistState = {
	items: Todo[];
};

const saved = loadJson<PersistState>(LS_KEY);
if (saved?.items) {
	store.dispatch(setTodos(saved.items));
}

store.subscribe(() => {
	const st = store.getState();
	saveJson(LS_KEY, { items: st.todos.items } satisfies PersistState);
});

ReactDOM.createRoot(document.getElementById('root')!).render(
	<React.StrictMode>
		<Provider store={store}>
			<App />
		</Provider>
	</React.StrictMode>,
);
