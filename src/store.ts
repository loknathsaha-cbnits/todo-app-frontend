import { create } from "zustand";
import type { ApiTodo, Todo } from "./types/Todo";
import { v4 as uuidv4 } from "uuid";

interface TodoStore{
    todos: Todo[];
    addTodo: (title: string, dueDate: Date) => void;
    updateTodo: (id:string, title: string, dueDate: Date) => void;
    deleteTodo: (id:string) => void;
    toggleTodo: (id: string) => void;
    loadData: () => Promise<void>;
}


export const useTodoStore = create<TodoStore>((set)=>({
    todos: [],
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
    },

    loadData: async () => {

    const storageItems = localStorage.getItem("todos")

    if(storageItems){
        const result = JSON.parse(storageItems).map((todo: Todo)=>({
            ...todo,
            dueDate: new Date(todo.dueDate),
        })); 

        set({
            todos: result
        })

        return;
    }

    const response = await fetch('https://dummyjson.com/todos').then(res => res.json());

    const data: Todo[] = response.todos.map((res: ApiTodo)=>({
        id: String(res.id),
        completed: res.completed,
        title: res.todo,
        dueDate: new Date()
    }))

    set({
        todos: data
    })
    }

}))

