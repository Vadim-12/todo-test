import { useState } from 'react';
import { useAppDispatch } from '../../../app/hooks';
import { deleteTodo, editTodo, toggleTodo } from '../todo-slice';
import type { Todo } from '../types';

type Props = {
	todo: Todo;
	dragHandleProps?: React.HTMLAttributes<HTMLSpanElement>;
};

export function TodoItem({ todo, dragHandleProps }: Props) {
	const dispatch = useAppDispatch();
	const [editing, setEditing] = useState<boolean>(false);
	const [value, setValue] = useState<string>(todo.title);

	const startEdit = () => {
		setValue(todo.title);
		setEditing(true);
	};

	const save = () => {
		const title = value.trim();
		if (!title) return;
		dispatch(editTodo({ id: todo.id, title }));
		setEditing(false);
	};

	return (
		<div
			className={[
				'group flex items-start gap-3 rounded-xl border border-zinc-200 bg-white px-3 py-2',
				'shadow-sm transition-shadow duration-200 hover:shadow-md',
			].join(' ')}
		>
			<span
				{...dragHandleProps}
				title='Перетащить'
				className={[
					'select-none rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 text-zinc-500',
					'cursor-grab active:cursor-grabbing',
					'transition-colors hover:bg-zinc-100 hover:text-zinc-700',
				].join(' ')}
				aria-label='drag-handle'
			>
				⠿
			</span>

			<input
				type='checkbox'
				checked={todo.completed}
				onChange={() => dispatch(toggleTodo({ id: todo.id }))}
				className='mt-1 h-4 w-4 accent-zinc-900'
				aria-label='toggle'
			/>

			<div className='min-w-0 flex-1'>
				{!editing ? (
					<div
						onDoubleClick={startEdit}
						className={[
							'cursor-text text-sm leading-5',
							'whitespace-pre-wrap wrap-break-word',
							todo.completed ? 'text-zinc-400 line-through' : 'text-zinc-900',
						].join(' ')}
						title={todo.title}
					>
						{todo.title}
					</div>
				) : (
					<input
						value={value}
						autoFocus
						onChange={(e) => setValue(e.target.value)}
						onKeyDown={(e) => {
							if (e.key === 'Enter') {
								save();
							}
							if (e.key === 'Escape') {
								setValue(todo.title);
								setEditing(false);
							}
						}}
						onBlur={save}
						className={[
							'w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm outline-none',
							'focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200',
						].join(' ')}
					/>
				)}
			</div>

			<button
				type='button'
				onClick={() => dispatch(deleteTodo({ id: todo.id }))}
				className={[
					'rounded-lg px-3 py-2 text-sm font-medium',
					'text-zinc-600 hover:text-zinc-900',
					'hover:bg-zinc-100 transition-colors',
					'focus:outline-none focus:ring-2 focus:ring-zinc-200',
				].join(' ')}
			>
				Удалить
			</button>
		</div>
	);
}
