export default function SideBar({ setFilter, filter }) {
  const menu = [
    { label: "All Tasks", value: "all" },
    { label: "Completed", value: "completed" },
    { label: "Pending", value: "pending" },
  ];

  return (
    <div className="h-screen w-64 bg-blue-700 text-white p-5">
      <h1 className="text-2xl font-bold mb-6">My Todo List</h1>

      <ul className="space-y-3">
        {menu.map((item) => (
          <li
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`p-2 rounded cursor-pointer transition ${
              filter === item.value
                ? "bg-orange-500"
                : "hover:bg-blue-500"
            }`}
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}