import { useState } from "react";

interface TodoInputModalProps {
  onClose: () => void;
  onSubmit: (title: string, dueDate: Date) => void;

  initialTitle?: string;
  initialDueDate?: Date;
  buttonText?: string;
}
export default function TodoInputModal({ onClose, onSubmit, initialTitle, initialDueDate, buttonText }: TodoInputModalProps) {
  const [title, setTitle] = useState(initialTitle ?? "");
  const [dueDate, setDueDate] = useState(initialDueDate ? initialDueDate.toISOString().split('T')[0]
                                        : new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(title, new Date(dueDate));
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/40 ">
      <div className="w-96 rounded-lg bg-black dark:bg-white p-6 shadow-xl text-gray-900 dark:text-white border-2 border-white">
        <h2 className="mb-4 text-xl font-semibold text-white dark:text-gray-950">Add Todo</h2>

        <form onSubmit={handleSubmit} >
          <label className="mb-1 block text-sm font-medium text-white dark:text-gray-950">
            Todo Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mb-4 w-full rounded border border-gray-300 text-white dark:text-gray-950 p-2 dark:border-gray-200"   //bg-white   dark:bg-gray-100
            placeholder="Enter todo name"
            required
          />

          <div>
            <label className="mb-1 block text-sm font-medium text-white dark:text-gray-950">
              Due Date
            </label>

            <input 
              type="date" 
              value={dueDate || new Date().toISOString().split('T')[0]} 
              onChange={(e) => setDueDate(e.target.value)} 
              className="mb-4 w-full rounded border border-gray-300 text-white dark:text-gray-950 p-2 dark:border-gray-200"
              required
              />
          </div>

          <div className="flex justify-end gap-2 m-2">
            <button type="submit" className="cursor-pointer hover:bg-blue-700 rounded bg-blue-600 px-4 py-2 text-white">
              {buttonText}
            </button>
            <button type="button" onClick={onClose} className="cursor-pointer text-white dark:text-gray-950 rounded border border-gray-300 px-4 py-2">
              Cancel
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}