function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="bg-white p-4 rounded-lg shadow flex flex-col md:flex-row md:justify-between md:items-center gap-3">
      <span
        className={`flex-1 break-words ${
          task.completed ? "line-through text-gray-400" : ""
        }`}
      >
        {task.text}
      </span>

      <div className="flex gap-2 justify-end">
        <button
          onClick={() => onToggle(task.id)}
          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded w-full md:w-auto"
        >
          ✓
        </button>

        <button
          onClick={() => onDelete(task.id)}
          className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded w-full md:w-auto"
        >
          ✕
        </button>
      </div>
    </li>
  );
}

export default function TaskList({ tasks, onToggle, onDelete }) {
  return tasks.length === 0 ? (
    <div className="text-center mt-10 text-gray-500">
      <p>No tasks found 🚫</p>
      <p className="text-sm">Add a task to get started</p>
    </div>
  ) : (
    <ul className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}