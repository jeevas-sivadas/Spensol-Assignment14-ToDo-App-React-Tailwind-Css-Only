import { useState } from "react";

export default function NavBar({ setTasks }) {
  const [input, setInput] = useState("");

  const addTask = () => {
    if (!input.trim()) return;

    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: input.trim(),
        completed: false,
      },
    ]);

    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };

  return (
    <div className="bg-white shadow p-4 flex flex-col md:flex-row items-center justify-between gap-3">
      <h1 className="text-2xl font-bold text-gray-800">Todo App</h1>

      <div className="flex items-center gap-2 w-full md:w-auto">
        <input
          type="text"
          placeholder="Add task..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="border px-3 py-2 rounded outline-none focus:ring-2 focus:ring-blue-400 w-full md:w-64"
        />

        <button
          onClick={addTask}
          className="bg-orange-500 hover:bg-orange-600 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl font-bold transition"
        >
          +
        </button>
      </div>
    </div>
  );
}