import { useState } from "react";

export default function NavBar({ tasks, setTasks }) {
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input,
        completed: false,
      },
    ]);

    setInput("");
  };

  return (
    <div className="bg-white shadow p-4 flex items-center justify-between">
      <h1 className="text-2xl font-bold text-gray-800">Todo App</h1>

      <div className="flex items-center gap-2">
        <input
          type="text"
          placeholder="Add task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className="border px-3 py-2 rounded outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={addTask}
          className="bg-orange-500 hover:bg-orange-700 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold"
        >
          +
        </button>
      </div>
    </div>
  );
}