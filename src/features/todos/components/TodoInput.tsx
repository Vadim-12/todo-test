import { useState, type FormEvent } from 'react';
import { useAppDispatch } from '../../../app/hooks';
import { addTodo } from '../todo-slice';
import type { Todo } from '../types';

const makeId = (): string =>
	typeof crypto !== 'undefined' && 'randomUUID' in crypto
		? crypto.randomUUID()
		: `${Date.now()}_${Math.random().toString(16).slice(2)}`;

export function TodoInput() {
	const dispatch = useAppDispatch();
	const [value, setValue] = useState<string>('');

	const canSubmit = value.trim().length > 0;

	const onSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		const title = value.trim();
		if (!title) return;

		const todo: Todo = {
			id: makeId(),
			title,
			completed: false,
			createdAt: Date.now(),
		};

		dispatch(addTodo(todo));
		setValue('');
	};

	return (
		<form onSubmit={onSubmit} className='flex gap-2'>
			<input
				value={value}
				onChange={(e) => setValue(e.target.value)}
				placeholder='Новая задача…'
				className={[
					'flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none',
					'focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200',
				].join(' ')}
			/>
			<button
				type='submit'
				disabled={!canSubmit}
				className={[
					'rounded-xl px-4 py-3 text-sm font-semibold',
					'bg-zinc-900 text-white shadow-sm',
					'transition-transform duration-150 active:scale-[0.98]',
					'hover:bg-zinc-800',
					'disabled:bg-zinc-300 disabled:text-zinc-600 disabled:cursor-not-allowed',
					'focus:outline-none focus:ring-2 focus:ring-zinc-200',
				].join(' ')}
			>
				Добавить
			</button>
		</form>
	);
}
