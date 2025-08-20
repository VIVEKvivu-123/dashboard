import { useState } from "react";
import UserTable from "../components/UserTable";

const AdminPage = () => {
  const [users, setUsers] = useState([
    { username: "admin", role: "admin" },
    { username: "manager", role: "manager" },
    { username: "employee", role: "employee" },
  ]);

  const [newUser, setNewUser] = useState({ username: "", role: "employee" });
  const [editingUser, setEditingUser] = useState(null);

  // Add User
  const handleAddUser = () => {
    if (!newUser.username) return alert("Username required");
    setUsers([...users, newUser]);
    setNewUser({ username: "", role: "employee" });
  };

  // Delete User
  const handleDeleteUser = (username) => {
    setUsers(users.filter((u) => u.username !== username));
  };

  // Edit User
  const handleEditUser = (user) => {
    setEditingUser(user);
  };

  // Save Edited User
  const handleSaveEdit = () => {
    setUsers(
      users.map((u) =>
        u.username === editingUser.username ? editingUser : u
      )
    );
    setEditingUser(null);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

      {/* Add New User */}
      <div className="bg-white shadow rounded-lg p-4 mb-6">
        <h2 className="text-lg font-semibold mb-3">Add New User</h2>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Username"
            className="border p-2 rounded w-1/3"
            value={newUser.username}
            onChange={(e) =>
              setNewUser({ ...newUser, username: e.target.value })
            }
          />
          <select
            className="border p-2 rounded"
            value={newUser.role}
            onChange={(e) => setNewUser({ ...newUser, role: e.target.value })}
          >
            <option value="employee">Employee</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
          <button
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
            onClick={handleAddUser}
          >
            Add
          </button>
        </div>
      </div>

      {/* Edit User */}
      {editingUser && (
        <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4 mb-6">
          <h2 className="text-lg font-semibold mb-3">Edit User</h2>
          <div className="flex gap-2">
            <input
              type="text"
              className="border p-2 rounded w-1/3"
              value={editingUser.username}
              disabled
            />
            <select
              className="border p-2 rounded"
              value={editingUser.role}
              onChange={(e) =>
                setEditingUser({ ...editingUser, role: e.target.value })
              }
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
              <option value="admin">Admin</option>
            </select>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={handleSaveEdit}
            >
              Save
            </button>
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              onClick={() => setEditingUser(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* User Table */}
      <UserTable
        users={users}
        onDelete={handleDeleteUser}
        onEdit={handleEditUser}
      />
    </div>
  );
};

export default AdminPage;
