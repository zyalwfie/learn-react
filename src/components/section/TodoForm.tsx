import { useState } from 'react';
import { Button } from '../ui/button';
import {
	Field,
	FieldDescription,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from '../ui/field';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import type { Todo } from '../../App';
import { toast } from 'sonner';

type TodoFormProps = {
	onAddTodo: (todo: Todo) => void;
};

export function TodoForm({ onAddTodo }: TodoFormProps) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		if (!title.trim()) return;

		onAddTodo({ title, description });
		toast.success('Todo has been created.', { position: 'top-right' });

		setTitle('');
		setDescription('');
	}

	return (
		<div className='w-full max-w-md'>
			<form onSubmit={handleSubmit}>
				<FieldGroup>
					<FieldSet>
						<FieldLegend>Todo App</FieldLegend>
						<FieldDescription>
							Add some todos and manage todos.
						</FieldDescription>

						<Field>
							<FieldLabel>Title</FieldLabel>
							<Input
								placeholder='Title for todo'
								value={title}
								onChange={(e) => setTitle(e.target.value)}
							/>
						</Field>
					</FieldSet>

					<FieldSet>
						<Field>
							<FieldLabel>Description</FieldLabel>
							<Textarea
								rows={4}
								placeholder='Add description'
								value={description}
								onChange={(e) => setDescription(e.target.value)}
							/>
							<FieldDescription>
								Short brief of todo
							</FieldDescription>
						</Field>
					</FieldSet>

					<Field orientation='horizontal'>
						<Button type='submit'>Add todo</Button>
						<Button
							type='button'
							variant='outline'
							onClick={() => {
								setTitle('');
								setDescription('');
							}}
						>
							Cancel
						</Button>
					</Field>
				</FieldGroup>
			</form>
		</div>
	);
}
