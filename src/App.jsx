import { TodosProvider } from './context/TodosProvider.jsx';
import { TodoForm } from './components/TodoForm.jsx';
import { TodoList } from './components/TodoList.jsx';

export default function App() {
	return (
		<TodosProvider>
			<div className="app">
				<h1>Список дел</h1>
				<TodoForm />
				<TodoList />
			</div>
		</TodosProvider>
	);
}
