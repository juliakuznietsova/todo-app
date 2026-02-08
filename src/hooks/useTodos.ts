import { useState, useEffect } from 'react';
import type { Todo } from '../types/todo';


export function useTodos() {


    // ⬅️ 1. ЗАВАНТАЖЕННЯ при старті
    const [todos, setTodos] = useState<Todo[]>(() => {
        const savedTodos = localStorage.getItem("todos");
        return savedTodos ? JSON.parse(savedTodos) : [];
    });

    // ⬅️ 2. ЗБЕРЕЖЕННЯ при кожній зміні
    useEffect(() => {
        localStorage.setItem("todos", JSON.stringify(todos));
    }, [todos]);

    const addTodo = (task: string) => {
        const newTodo: Todo = {
            id: crypto.randomUUID(),
            task,
            isCompleted: false
        }

        const updatedTodos = [...todos, newTodo];
        setTodos(updatedTodos);
    }

    const handleDeleteItem = (id: string) => {
        const updatedTodos = todos.filter(todo => {
            return todo.id !== id;
        });

        setTodos(updatedTodos);
    }

    const handleCheckbox = (id: string) => {
        const updatedTodoStatus = todos.map(todo =>
            todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
        );

        setTodos(updatedTodoStatus);

    }

    const editTodo = (id: string, newTask: string) => {
        if (newTask.trim() === "") return;
        setTodos(prev => prev.map(todo =>
            todo.id === id ? { ...todo, task: newTask } : todo
        ));
    }

    const clearCompleted = () => {
        setTodos(prev => prev.filter(todo => !todo.isCompleted));
        // const todosWithoutCompleted = todos.filter(el => el.isCompleted === false);
        // localStorage.setItem("todos", JSON.stringify(todosWithoutCompleted));
        // window.location.reload();
    }

    return {
        todos,
        addTodo,
        handleDeleteItem,
        handleCheckbox,
        editTodo,
        clearCompleted
    };

}