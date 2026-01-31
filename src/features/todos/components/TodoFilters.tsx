import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { clearCompleted, setFilter } from '../todo-slice';
import { selectTodosState } from '../selectors';
import type { Filter } from '../types';

const filters: Filter[] = ['all', 'active', 'completed'];

const label = (f: Filter) =>
	f === 'all' ? 'Все' : f === 'active' ? 'Активные' : 'Выполненные';

export function TodoFilters() {
	const dispatch = useAppDispatch();
	const { filter, items } = useAppSelector(selectTodosState);

	const completedCount = items.filter((t) => t.completed).length;

	return (
		<div className='flex flex-wrap items-center gap-2'>
			<div className='inline-flex rounded-xl border border-zinc-200 bg-white p-1 shadow-sm'>
				{filters.map((f) => {
					const active = f === filter;
					return (
						<button
							key={f}
							type='button'
							onClick={() => dispatch(setFilter(f))}
							className={[
								'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
								active
									? 'bg-zinc-900 text-white'
									: 'text-zinc-700 hover:bg-zinc-100',
							].join(' ')}
						>
							{label(f)}
						</button>
					);
				})}
			</div>

			<div className='ml-auto' />

			<button
				type='button'
				onClick={() => dispatch(clearCompleted())}
				disabled={completedCount === 0}
				title='Удалить выполненные'
				className={[
					'rounded-xl px-3 py-2 text-sm font-semibold',
					'bg-white border border-zinc-200 text-zinc-700 shadow-sm',
					'hover:bg-zinc-100 transition-colors',
					'disabled:opacity-50 disabled:cursor-not-allowed',
					'focus:outline-none focus:ring-2 focus:ring-zinc-200',
				].join(' ')}
			>
				Очистить выполненные ({completedCount})
			</button>
		</div>
	);
}
