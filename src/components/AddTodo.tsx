import { useState } from "react";

interface AddTodoProps {
  onAddTodo: (title: string) => void;
}

function AddTodo({ onAddTodo }: AddTodoProps) {
  const [title, setTitle] = useState("");
//   const [ desc, setDesc ] = useState("");

  const handleSubmit = () => {
    if (!title.trim()) return;

    onAddTodo(title);
    setTitle("");
  };

  return (
    <div className="mb-6 flex gap-3">
      <input
        type="text"
        placeholder="Enter a task"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="flex-1 rounded-lg border px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button onClick={handleSubmit} className="rounded-lg bg-blue-600 px-5 py-2 text-white hover:bg-blue-700">
        Add
      </button>
    </div>
  );
}

export default AddTodo;