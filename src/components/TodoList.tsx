import { useEffect, useRef, useState } from "react";
import type { Todo } from "../types/Todo";
import TodoItem from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
}

function TodoList({ todos }: TodoListProps) {

  const [searchId, setSearchId] = useState<string>("")
  const [isSearched, setIsSearched] = useState<boolean>(false)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(()=>{
    inputRef.current?.focus()
  }, [])

  return (

    <>
    <div className="flex items-center justify-center w-full">
    <input className="flex items-center w-full justify-center text-white dark:text-black p-1 border-2 rounded-lg border-gray-400 my-2" 
    placeholder="Search todo"
    ref={inputRef}
    value = {searchId}
    onChange={(e) => {
      setIsSearched(true)
      setSearchId(e.target.value)
    }}
    />
    </div>

    { isSearched ? 
      <ul className="space-y-2">
        {todos
        .filter((todo)=>todo.title.toLowerCase().includes(searchId.toLowerCase()))
        .map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      :<ul className="space-y-2">
        {todos
        .map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </ul>
      }
    </>
  );
}

export default TodoList;