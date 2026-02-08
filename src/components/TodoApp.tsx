import TodoInput from './TodoInput';
import TodoList from './TodoList';
import { useTodos } from '../hooks/useTodos';

export default function TodoApp() {

    const {
        todos,
        addTodo,
        handleDeleteItem,
        handleCheckbox,
        editTodo,
        clearCompleted
    } = useTodos();


    return (
        <>
            <TodoInput onAdd={addTodo} />
            <TodoList
                todos={todos}
                onDelete={handleDeleteItem}
                onToggle={handleCheckbox} 
                onEdit={editTodo}
                />

            <button disabled={todos.filter(el => el.isCompleted).length === 0} onClick={clearCompleted}>Clear completed</button>
        </>
    )
}