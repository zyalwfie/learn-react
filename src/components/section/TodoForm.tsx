import { useState } from 'react';
import { Button } from '../ui/button';
import {
	Field,
	FieldDescription,
	FieldError,
	FieldGroup,
	FieldLabel,
	FieldLegend,
	FieldSet,
} from '../ui/field';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import type { Todo } from '../../App';
import { toast } from 'sonner';
import ShinyText from '../ui/shiny-text';

type TodoFormProps = {
	onAddTodo: (todo: Todo) => void;
	doneTodosTotal: number;
	totalTodos: number;
};

type FieldErrorType = {
	message?: string;
};

type TodoErrors = {
	title?: FieldErrorType;
	description?: FieldErrorType;
};

export function TodoForm({
	onAddTodo,
	doneTodosTotal,
	totalTodos,
}: TodoFormProps) {
	const [title, setTitle] = useState('');
	const [description, setDescription] = useState('');
	const isDone = false;
	const [errors, setErrors] = useState<TodoErrors>({});

	function validate(): TodoErrors {
		const newErrors: TodoErrors = {};

		if (!title.trim()) {
			newErrors.title = {
				message: 'Title is required',
			};
		} else if (title.trim().length < 3) {
			newErrors.title = {
				message: 'Title must be at least 3 characters',
			};
		}

		if (description && description.trim().length < 5) {
			newErrors.description = {
				message: 'Description must be at least 5 characters',
			};
		}

		return newErrors;
	}

	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();

		const validationErrors = validate();

		if (Object.keys(validationErrors).length > 0) {
			setErrors(validationErrors);
			return;
		}

		onAddTodo({ title, description, isDone });
		toast.success('Todo has been created.', { position: 'top-right' });

		setTitle('');
		setDescription('');
		setErrors({});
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
						<FieldDescription>
							{totalTodos > 0 && (
								<ShinyText
									text={`You have checked todo ${doneTodosTotal} of ${totalTodos} todos`}
									speed={3}
									delay={1}
									color='#000'
									shineColor='#ffffff'
									spread={120}
									direction='left'
									yoyo={false}
									pauseOnHover={false}
									disabled={false}
								/>
							)}
						</FieldDescription>

						<Field>
							<FieldLabel>Title</FieldLabel>
							<Input
								placeholder='Title for todo'
								value={title}
								onChange={(e) => {
									setTitle(e.target.value);
									if (errors.title) {
										setErrors((prev) => ({
											...prev,
											title: undefined,
										}));
									}
								}}
								aria-invalid={!!errors.title}
							/>
							{errors.title && (
								<FieldError errors={[errors.title]} />
							)}
						</Field>
					</FieldSet>

					<FieldSet>
						<Field>
							<FieldLabel>Description</FieldLabel>
							<Textarea
								rows={4}
								placeholder='Add description'
								value={description}
								onChange={(e) => {
									setDescription(e.target.value);
									if (errors.description) {
										setErrors((prev) => ({
											...prev,
											description: undefined,
										}));
									}
								}}
								aria-invalid={!!errors.description}
							/>
							<FieldDescription>
								Short brief of todo
							</FieldDescription>
							{errors.description && (
								<FieldError errors={[errors.description]} />
							)}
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
								setErrors({});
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
