const ManagerPage = () => {
  const employees = [
    { id: 1, name: "Alice", role: "employee" },
    { id: 2, name: "Charlie", role: "employee" },
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-green-600 mb-4">👥 Employees</h2>
      <ul className="space-y-2">
        {employees.map((e) => (
          <li
            key={e.id}
            className="p-3 bg-white rounded shadow border hover:shadow-md transition"
          >
            {e.name} ({e.role})
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ManagerPage;
