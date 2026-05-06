export default function SideBar({ setFilter, filter }) {
  const menu = [
    { label: "All Tasks", value: "all" },
    { label: "Completed", value: "completed" },
    { label: "Pending", value: "pending" },
  ];

  return (
    <div className="bg-blue-700 text-white p-5 w-full md:w-64 md:h-screen">
      <h1 className="text-2xl font-bold mb-4 md:mb-6 text-center md:text-left">
        My Todo List
      </h1>

      <ul className="flex flex-col space-y-3">
        {menu.map((item) => (
          <li
            key={item.value}
            onClick={() => setFilter(item.value)}
            className={`p-2 rounded cursor-pointer transition text-center md:text-left ${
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