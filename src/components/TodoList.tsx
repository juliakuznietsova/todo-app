import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";


export default function TodoList({ todos, onDelete, onToggle }: { todos: Todo[], onDelete: (id: string) => void, onToggle: (id: string) => void }) {
    return (
        <>
            <p>List of all todos:</p>
            <ul>
                {todos.map(todo => (
                    <TodoItem todo={todo} onDelete={onDelete} onToggle={onToggle} />
                ))}
            </ul>
        </>
    )
}
