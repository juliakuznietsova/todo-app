import type { Todo } from "../types/todo";
import TodoItem from "./TodoItem";


export default function TodoList({ todos, onDelete, onToggle, onEdit }:
    {
        todos: Todo[],
        onDelete: (id: string) => void,
        onToggle: (id: string) => void,
        onEdit: (id: string, task: string) => void
    }) {

    return (
        <>
            <p>List of all todos:</p>
            <ul>
                {todos.map(todo => (
                    <TodoItem
                        key={todo.id}
                        todo={todo}
                        onDelete={onDelete}
                        onToggle={onToggle}
                        onEdit={onEdit}
                    />
                ))}
            </ul>
        </>
    )
}
