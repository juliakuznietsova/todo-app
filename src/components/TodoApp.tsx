import { useState, useEffect } from 'react';
import type { Todo } from '../types/todo';
import TodoInput from './TodoInput';
import TodoList from './TodoList';
import { v4 as uuidv4 } from "uuid";

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);

    useEffect(() => {
        const savedTodos = localStorage.getItem("todos");
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
        }
    }, []);

    const addTodo = (task: string) => {
        const newTodo: Todo = {
            id: uuidv4(),
            task,
            isCompleted: false
        }

        const updatedTodos = [...todos, newTodo];
        setTodos(updatedTodos);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
        
    }

    const handleDeleteItem = (id: string) => {
        const updatedTodos = todos.filter(todo => {
            return todo.id !== id;
        });
        setTodos(updatedTodos);
        localStorage.setItem("todos", JSON.stringify(updatedTodos));
    }

    const handleCheckbox = (id: string) => {
        const updatedTodoStatus = todos.map(todo => 
            todo.id === id ? {...todo, isCompleted: !todo.isCompleted} : todo
        );

        setTodos(updatedTodoStatus);
        localStorage.setItem("todos", JSON.stringify(updatedTodoStatus));

    }

    return (
        <>
            <TodoInput onAdd={addTodo} />
            <TodoList todos={todos} onDelete={handleDeleteItem} onToggle={handleCheckbox} />
        </>
    )
}