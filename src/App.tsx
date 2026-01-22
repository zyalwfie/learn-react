import { useState } from 'react';
import { TodoForm } from './components/section/TodoForm';
import { TodoList } from './components/section/TodoList';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export type Todo = {
	title: String;
	description: String;
	isDone?: Boolean;
};

function App() {
	const [todos, setTodos] = useState<Todo[]>([]);

	const totalTodos = todos.length;
	const doneTodosTotal = todos.filter((todo) => todo.isDone).length;

	function addTodo(todo: Todo) {
		setTodos((prev) => [...prev, todo]);
	}

	function deleteTodo(index: number) {
		setTodos((prev) => prev.filter((_, i) => i !== index));
		toast.success('Todo has been deleted.', { position: 'top-right' });
	}

	function markTodo(index: number) {
		setTodos((prevTodos) =>
			prevTodos.map((todo, i) =>
				i === index ? { ...todo, isDone: !todo.isDone } : todo,
			),
		);
	}

	return (
		<>
			<Toaster />
			<TodoForm onAddTodo={addTodo} doneTodosTotal={doneTodosTotal} totalTodos={totalTodos} />
			<TodoList todos={todos} onDelete={deleteTodo} onToggle={markTodo} />
		</>
	);
}

export default App;
