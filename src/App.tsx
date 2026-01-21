import { useState } from 'react';
import { TodoForm } from './components/section/TodoForm';
import { TodoList } from './components/section/TodoList';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner';

export type Todo = {
	title: String,
	description : String,
}

function App() {
	const [todos, setTodos] = useState<Todo[]>([]);
	
	function addTodo(todo: Todo) {
		setTodos((prev) => [...prev, todo]);
	}

	function deleteTodo(index: number) {
		setTodos((prev) => prev.filter((_, i) => i !== index));
		toast.success('Todo has been deleted.', {position: 'top-right'})
	}
	
	return (
		<>
			<Toaster />
			<TodoForm onAddTodo={addTodo} />
			<TodoList todos={todos} onDelete={deleteTodo} />
		</>
	);
}

export default App;
