import { useEffect, useState } from "react";
// import AddTodo from "./components/AddTodo";
// import { todos as initialTodos } from "./data/todos"
// import type { Todo } from "./types/Todo";
// import { v4 as uuidv4 } from "uuid";
// import Test from "./components/Test";
import TodoList from "./components/TodoList";
import TodoInputModal from "./components/TodoInputModal";
import { useTodoStore } from "./store";

function App() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const todos = useTodoStore(state => state.todos)
  const addTodo = useTodoStore(state => state.addTodo)
  const [isDark, setIsDark] = useState(()=>{
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos))
  },[todos]);

  useEffect(() => {
    if(isDark)
      document.documentElement.classList.add("dark");
    else
      document.documentElement.classList.remove("dark")

    localStorage.setItem( "theme", isDark ? "dark" : "light" );

  }, [isDark]);


  // const toggleTodo = (id: string) => {
  //     setTodos((prev) =>
  //       prev.map( (todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo )
  //     );
  //   };

  // const addTodo = (title: string, dueDate: Date) => {
  //   const newTodo: Todo = {
  //     id: uuidv4(),
  //     title,
  //     completed: false,
  //     dueDate,
  //   };

  //   setTodos((prev) => [...prev, newTodo]);
  // };

  // const deleteTodo = (id: string) => {
  //   setTodos((prev) => prev.filter((todo) => todo.id !== id));
  // }

  // const updateTodo = (id: string, title: string, dueDate: Date) => {
  //   setTodos((prev) => prev.map((todo) => todo.id === id ? {...todo, title, dueDate}: todo))
  // }

  return (
    <div className="min-h-screen bg-black dark:bg-gray-100">
      <div className="mx-auto max-w-2xl p-6">
        <h1 className="mb-6 text-center text-4xl font-bold text-white dark:text-gray-950">
          <span>Todo App</span>
          <span>
            <button
             onClick={() => {setIsModalOpen(true)}}
             className="cursor-pointer ml-67 rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700 text-sm">
              Add Task
            </button>
          </span>
          <span>
            <button
              onClick={() => setIsDark((prev) => !prev)}
              className="ml-2 rounded-lg bg-gray-700 px-5 py-2 text-white text-sm">
              {isDark ? "Light" : "Dark"}
            </button>
          </span>
        </h1>


        {isModalOpen && (
          <TodoInputModal
            onClose={() => setIsModalOpen(false)}
            onSubmit={addTodo}
            buttonText="Add"
          />)}

        {/* <AddTodo onAddTodo={addTodo} /> */}
        <TodoList todos={todos}/>
      </div>

      {/* <Test /> */}
    </div>
  );
}

export default App;