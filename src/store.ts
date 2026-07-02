import { create } from "zustand";
import type { Todo } from "./types/Todo";
import { todos as initialTodos } from "./data/todos";
import { v4 as uuidv4 } from "uuid";

interface TodoStore{
    todos: Todo[];
    addTodo: (title: string, dueDate: Date) => void;
    updateTodo: (id:string, title: string, dueDate: Date) => void;
    deleteTodo: (id:string) => void;
    toggleTodo: (id: string) => void;
}

const loadData = (): Todo[] => {

    const storageItems = localStorage.getItem("todos")

    if(storageItems){
        const result = JSON.parse(storageItems);
        return result.map((todo: Todo)=>({
            ...todo,
            dueDate: new Date(todo.dueDate),
        })); 
    }

    return initialTodos
}

export const useTodoStore = create<TodoStore>((set)=>({
    todos: loadData(),
    addTodo: (title, dueDate) => {
        const newTodo: Todo = {
            id: uuidv4(),
            title,
            completed: false,
            dueDate
        }

        set((state)=>({
            todos: [...state.todos, newTodo]
        }))
    },

    deleteTodo: (id: string) => {
        set((state)=>({
            todos: state.todos.filter((todo) => todo.id !== id)
        }))
    },

    updateTodo: (id:string, title: string, dueDate: Date) => {
        set((state)=>({
            todos: state.todos.map((todo) => todo.id === id ? {...todo, title, dueDate} : todo)
        }))
    },
    toggleTodo: (id: string) => {
        set((state)=>({
            todos: state.todos.map(todo => todo.id === id ? {...todo, completed: !todo.completed} : todo)
        }))
    }

}))

