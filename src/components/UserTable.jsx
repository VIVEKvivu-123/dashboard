import { useState } from "react";
import { FiEdit, FiTrash2 } from "react-icons/fi";

const UserTable = ({ users, onDelete, onEdit }) => {
  const [search, setSearch] = useState("");

  const filtered = users.filter((u) =>
    u.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bg-white shadow rounded-lg p-4">
      <h2 className="text-xl font-semibold mb-4">User Management</h2>

      <input
        type="text"
        placeholder="🔍 Search users..."
        className="border p-2 mb-3 rounded w-full"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table className="w-full border-collapse border border-gray-200">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="border p-2">Username</th>
            <th className="border p-2">Role</th>
            <th className="border p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((user) => (
              <tr key={user.username} className="hover:bg-gray-50">
                <td className="border p-2">{user.username}</td>
                <td className="border p-2 capitalize">{user.role}</td>
                <td className="border p-2 flex gap-2">
                  <button
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600 flex items-center gap-1"
                    onClick={() => onEdit(user)}
                  >
                    <FiEdit /> Edit
                  </button>
                  <button
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 flex items-center gap-1"
                    onClick={() => onDelete(user.username)}
                  >
                    <FiTrash2 /> Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="p-2 text-center" colSpan={3}>
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserTable;
