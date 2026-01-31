import React, { useMemo } from 'react';
import {
	DndContext,
	PointerSensor,
	useSensor,
	useSensors,
	type DragEndEvent,
} from '@dnd-kit/core';
import {
	SortableContext,
	useSortable,
	verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { selectVisibleTodos } from '../selectors';
import { reorderTodos } from '../todo-slice';
import type { Todo, TodoId } from '../types';
import { TodoItem } from './TodoItem';

function SortableRow({ todo, index }: { todo: Todo; index: number }) {
	const {
		attributes,
		listeners,
		setNodeRef,
		transform,
		transition,
		isDragging,
	} = useSortable({ id: todo.id });

	const style: React.CSSProperties = {
		transform: CSS.Transform.toString(transform),
		transition,
		animationDelay: `${index * 40}ms`,
	};

	return (
		<div
			ref={setNodeRef}
			style={style}
			className={[
				'w-full opacity-0 animate-row-in',
				isDragging
					? 'z-10 scale-[1.01] rotate-[0.2deg] shadow-lg ring-2 ring-zinc-200'
					: 'shadow-none',
				'transition-[box-shadow,transform] duration-200',
			].join(' ')}
		>
			<TodoItem
				todo={todo}
				dragHandleProps={{
					...attributes,
					...listeners,
				}}
			/>
		</div>
	);
}

export function TodoList() {
	const dispatch = useAppDispatch();
	const todos = useAppSelector(selectVisibleTodos);

	const sensors = useSensors(
		useSensor(PointerSensor, { activationConstraint: { distance: 6 } }),
	);

	const ids = useMemo<TodoId[]>(() => todos.map((t) => t.id), [todos]);

	const onDragEnd = (event: DragEndEvent) => {
		const { active, over } = event;
		if (!over) return;

		const activeId = String(active.id) as TodoId;
		const overId = String(over.id) as TodoId;

		if (activeId !== overId) {
			dispatch(reorderTodos({ activeId, overId }));
		}
	};

	if (todos.length === 0) {
		return (
			<div className='mt-4 text-sm text-zinc-500'>
				Пока задач нет. Добавь первую ✍️
			</div>
		);
	}

	return (
		<div className='mt-4'>
			<DndContext sensors={sensors} onDragEnd={onDragEnd}>
				<SortableContext items={ids} strategy={verticalListSortingStrategy}>
					<div className='grid gap-2'>
						{todos.map((todo, index) => (
							<SortableRow key={todo.id} todo={todo} index={index} />
						))}
					</div>
				</SortableContext>
			</DndContext>
		</div>
	);
}
