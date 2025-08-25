import { useContext, useState } from 'react';
import { TodosContext } from '../context/TodosContext.js';

export function TodoForm() {
	const { addTodo, loading, error } = useContext(TodosContext);
	const [text, setText] = useState('');

	const onSubmit = async (e) => {
		e.preventDefault();
		await addTodo(text);
		setText('');
	};

	return (
		<>
			<form onSubmit={onSubmit} className="row" style={{ gap: 8 }}>
				<input
					type="text"
					placeholder="Новая задача…"
					value={text}
					onChange={(e) => setText(e.target.value)}
				/>
				<button disabled={!text.trim() || loading}>Добавить</button>
			</form>
			<div className="state">
				{error && <span className="error">Ошибка: {error}</span>}
			</div>
			<hr />
		</>
	);
}
