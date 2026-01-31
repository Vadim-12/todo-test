import { TodoInput } from './features/todos/components/TodoInput';
import { TodoFilters } from './features/todos/components/TodoFilters';
import { TodoList } from './features/todos/components/TodoList';
import './index.css';

export default function App() {
	return (
		<div className='min-h-dvh bg-zinc-50'>
			<div className='mx-auto max-w-2xl px-4 py-10'>
				<div className='rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm'>
					<h1 className='mb-4 text-2xl font-bold text-zinc-900'>Todo List</h1>

					<TodoInput />

					<div className='mt-4'>
						<TodoFilters />
					</div>

					<TodoList />
				</div>

				<div className='mt-4 text-center text-xs text-zinc-500'>
					Double click по задаче — редактирование. Drag handle — перетаскивание.
				</div>
			</div>
		</div>
	);
}
