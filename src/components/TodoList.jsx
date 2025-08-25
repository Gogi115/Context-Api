import { useContext, useMemo } from 'react';
import { TodosContext } from '../context/TodosContext.js';
import { TodoItem } from './TodoItem.jsx';

export function TodoList() {
	const { todos, loading, error } = useContext(TodosContext);

	const stats = useMemo(() => {
		const done = todos.filter((t) => t.completed).length;
		return { total: todos.length, done, left: todos.length - done };
	}, [todos]);

	if (loading)
		return (
			<div style={{ textAlign: 'center', marginTop: 40 }}>
				<img
					src="/mona-loader.gif"
					alt="mona octocat loader"
					width={80}
					height={80}
					style={{
						display: 'block',
						margin: '0 auto 12px',
						imageRendering: 'pixelated',
					}}
				/>
				<p>Один момент please…</p>
			</div>
		);

	if (error) return <p className="error">Ошибка: {error}</p>;
	if (!todos.length) return <p>Пока задач нет</p>;

	return (
		<div>
			<div className="state" style={{ marginBottom: 8 }}>
				<span className="badge">Всего: {stats.total}</span>
				<span className="badge">Готово: {stats.done}</span>
				<span className="badge">Осталось: {stats.left}</span>
			</div>
			<ul>
				{todos.map((t) => (
					<TodoItem key={t.id} todo={t} />
				))}
			</ul>
		</div>
	);
}
