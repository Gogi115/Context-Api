import { useContext } from 'react';
import { TodosContext } from '../context/TodosContext.js';

export function TodoItem({ todo }) {
	const { toggleTodo, deleteTodo } = useContext(TodosContext);

	return (
		<li className="todo-item">
			<input
				type="checkbox"
				checked={todo.completed}
				onChange={() => toggleTodo(todo.id)}
			/>
			<span className={`todo-title ${todo.completed ? 'done' : ''}`}>
				{todo.title}
			</span>
			<button onClick={() => deleteTodo(todo.id)}>Удалить</button>
		</li>
	);
}
