import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      <h1 className="font-bold text-lg">⚡ ERP Dashboard</h1>

      {user && (
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">
            {user.username} ({user.role})
          </span>
          <button
            onClick={logout}
            className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
