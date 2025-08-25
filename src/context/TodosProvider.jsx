import { useEffect, useState, useCallback } from 'react';
import { TodosContext } from './TodosContext.js';

const API = 'http://localhost:3000/todos';

const DELAY_MS = 3000;

export function TodosProvider({ children }) {
	const [todos, setTodos] = useState([]);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState('');

	const loadTodos = useCallback(async () => {
		setError('');
		try {
			const res = await fetch(API);
			if (!res.ok) throw new Error('HTTP ' + res.status);
			const data = await res.json();

			const apply = () => {
				setTodos(data);
				setLoading(false);
			};
			if (DELAY_MS > 0) {
				setTimeout(apply, DELAY_MS);
			} else {
				apply();
			}
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Ошибка загрузки');
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		loadTodos();
	}, [loadTodos]);

	const addTodo = async (title) => {
		setError('');
		const newTodo = { title: title.trim(), completed: false };
		if (!newTodo.title) return;
		try {
			const res = await fetch(API, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify(newTodo),
			});
			if (!res.ok) throw new Error('HTTP ' + res.status);
			const created = await res.json();
			setTodos((prev) => [created, ...prev]);
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Ошибка добавления');
		}
	};

	const toggleTodo = async (id) => {
		setError('');
		const target = todos.find((t) => t.id === id);
		if (!target) return;
		try {
			const res = await fetch(`${API}/${id}`, {
				method: 'PATCH',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ completed: !target.completed }),
			});
			if (!res.ok) throw new Error('HTTP ' + res.status);
			const updated = await res.json();
			setTodos((prev) => prev.map((t) => (t.id === id ? updated : t)));
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Ошибка обновления');
		}
	};

	const deleteTodo = async (id) => {
		setError('');
		try {
			const res = await fetch(`${API}/${id}`, { method: 'DELETE' });
			if (!res.ok) throw new Error('HTTP ' + res.status);
			setTodos((prev) => prev.filter((t) => t.id !== id));
		} catch (e) {
			setError(e instanceof Error ? e.message : 'Ошибка удаления');
		}
	};

	const value = {
		todos,
		loading,
		error,
		addTodo,
		toggleTodo,
		deleteTodo,
		reload: loadTodos,
	};

	return <TodosContext.Provider value={value}>{children}</TodosContext.Provider>;
}
