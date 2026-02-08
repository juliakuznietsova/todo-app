import { useState } from "react";

export default function TodoInput({ onAdd }: { onAdd: (task: string) => void }) {

    const [task, setTask] = useState("");

    const handleAddTask = () => {
        if (task.trim() === "") return;
        onAdd(task);
        setTask("");
    }

    return (
        <>
            <input
                value={task}
                onChange={e => setTask(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        handleAddTask();
                    }
                }}
            />
            <button disabled={task.trim() === ""} onClick={handleAddTask}>Add Task</button>
        </>
    )
}