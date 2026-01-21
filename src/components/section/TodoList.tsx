import { Button } from '../../components/ui/button';
import {
	Item,
	ItemActions,
	ItemContent,
	ItemDescription,
	ItemTitle,
} from '../../components/ui/item';
import type { Todo } from '../../App';

type TodoListProps = {
	todos: Todo[];
	onDelete: (index: number) => void;
};

export function TodoList({ todos, onDelete }: TodoListProps) {
	if (!todos.length) return null;

	return (
		<div className='flex w-full max-w-md flex-col gap-6'>
			{todos.map((todo, index) => (
				<Item key={index} variant='outline'>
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
					</ItemActions>
				</Item>
			))}
		</div>
	);
}