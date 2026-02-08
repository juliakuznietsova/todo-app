import { useState } from "react";
import type { Todo } from "../types/todo";


export default function TodoItem({ todo, onDelete, onToggle, onEdit }: { todo: Todo, onDelete: (id: string) => void, onToggle: (id: string) => void, onEdit: (id: string, task: string) => void }) {

    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(todo.task);

    const handleSave = () => {
        onEdit(todo.id, draft);
        setIsEditing(false);
    }

    return (
        <div key={todo.id}>
            <input
                type="checkbox"
                checked={todo.isCompleted}
                onChange={() => onToggle(todo.id)}
            ></input>

            {isEditing ? (
                <input
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    onBlur={handleSave}
                    onKeyDown={e => e.key === "Enter" && handleSave()}
                    autoFocus
                />)
                : (
                    <span onDoubleClick={() => setIsEditing(true)}>{todo.task}</span>
                )
            }
            <button onClick={() => onDelete(todo.id)}>Delete me</button>
        </div>
    )
}