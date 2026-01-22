import { Button } from '../../components/ui/button';
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from '../../components/ui/item';
import type { Todo } from '../../App';
import { Check } from 'lucide-react';

type TodoListProps = {
	todos: Todo[];
	onDelete: (index: number) => void;
	onToggle: (index: number) => void;
};

export function TodoList({ todos, onDelete, onToggle }: TodoListProps) {
	if (!todos.length) return null;

	return (
		<div className='flex w-full max-w-md flex-col gap-6'>
			{todos.map((todo, index) => (
				<Item key={index} variant='outline'>
					{todo.isDone ? (
						<ItemMedia variant='icon'>
							<Check />
						</ItemMedia>
					) : (
						''
					)}
					<ItemContent>
						<ItemTitle>{todo.title}</ItemTitle>
						<ItemDescription>{todo.description}</ItemDescription>
					</ItemContent>
					<ItemActions>
						<Button
							size='sm'
							variant='destructive'
							onClick={() => onDelete(index)}
						>
							Delete
						</Button>
						{todo.isDone ? (
							<Button
								variant='outline'
								size='sm'
								onClick={() => onToggle(index)}
							>
								Undo
							</Button>
						) : (
							<Button
								size='sm'
								variant='ghost'
								onClick={() => onToggle(index)}
							>
								Mark done
							</Button>
						)}
					</ItemActions>
				</Item>
			))}
		</div>
	);
}
