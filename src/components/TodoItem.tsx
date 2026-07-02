import { useState } from "react";
import type { Todo } from "../types/Todo";
import TodoInputModal from "./TodoInputModal";
import { useTodoStore } from "@/store";

interface TodoItemProps {
  todo: Todo;
}

function TodoItem({ todo }: TodoItemProps) { 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const updateTodo = useTodoStore(state => state.updateTodo)
  const deleteTodo = useTodoStore(state => state.deleteTodo)
  const toggleTodo = useTodoStore(state => state.toggleTodo)

  return (

    <>
    {isModalOpen && (
        <TodoInputModal
          initialTitle={todo.title}
          initialDueDate={todo.dueDate}
          onClose={() => setIsModalOpen(false)}
          buttonText="Edit"
          onSubmit={(title: string, dueDate: Date) => {
            updateTodo(todo.id, title, dueDate);
            setIsModalOpen(false);
          }}
        />
      )}

      <li className="flex items-center justify-between rounded-lg border border-gray-300 dark:border-gray-200 p-4 shadow-sm">
      <div className="flex items-center gap-4 w-full ">        
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => toggleTodo(todo.id)}
          className="h-5 w-5 cursor-pointer"/>

         <div className="flex flex-col flex-1">
          <span
            className={todo.completed ? "line-through text-gray-500" : "text-white dark:text-gray-950"}>
            {todo.title}
          </span>

          <span className="text-sm text-white dark:text-gray-600">
            Due Date: {todo.dueDate.toLocaleDateString()}
          </span>
        </div>
           <div>
            <button
            onClick={() => setIsModalOpen(true)}
            className="cursor-pointer ml-4 rounded bg-green-500 px-3 py-1 text-white hover:bg-green-600">
              Edit
            </button>
            <button
            onClick={() => deleteTodo(todo.id)}
            className="cursor-pointer ml-2 rounded bg-red-500 px-3 py-1 text-white hover:bg-red-600">
              Delete
            </button>
           </div>
      </div>
    </li>
    </>
  );
}

export default TodoItem;