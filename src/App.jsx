import { useState } from "react";
import NavBar from "./component/NavBar";
import SideBar from "./component/SideBar";
import TaskList from "./component/TaskList";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");

  const toggleTask = (id) =>
    setTasks((t) =>
      t.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );

  const deleteTask = (id) =>
    setTasks((t) => t.filter((task) => task.id !== id));

  const filteredTasks = tasks.filter(
    (t) =>
      filter === "all" ||
      (filter === "completed" && t.completed) ||
      (filter === "pending" && !t.completed)
  );

  return (
    <div className="flex min-h-screen bg-gray-200">
      <SideBar setFilter={setFilter} filter={filter} />

      <div className="flex-1 flex flex-col">
        <NavBar setTasks={setTasks} />

        <main className="p-6 flex-1">
          <h2 className="text-2xl font-bold mb-4">Your Tasks</h2>

          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </main>
      </div>
    </div>
  );
}