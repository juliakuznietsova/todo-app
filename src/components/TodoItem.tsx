import type { Todo } from "../types/todo";


export default function TodoItem({ todo, onDelete, onToggle }: { todo: Todo, onDelete: (id: string) => void, onToggle: (id: string) => void }) {
    return (
        <div key={todo.id}>
            <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => onToggle(todo.id)}
            ></input>
            <li>{todo.task}</li>
            <button onClick={() => onDelete(todo.id)}>Delete me</button>
        </div>
    )
}