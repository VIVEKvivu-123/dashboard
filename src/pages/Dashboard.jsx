import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  const panels = {
    admin: {
      title: "Admin Panel",
      description: "Manage all users: add, edit, delete.",
      link: "/admin",
      color: "bg-red-100 border-red-500",
    },
    manager: {
      title: "Manager Panel",
      description: "View employees and their details.",
      link: "/manager",
      color: "bg-green-100 border-green-500",
    },
    employee: {
      title: "Employee Profile",
      description: "View your personal profile.",
      link: "/employee",
      color: "bg-blue-100 border-blue-500",
    },
  };

  const panel = panels[user.role];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Welcome, {user?.username} 🎉</h1>
      <div
        className={`p-6 rounded-xl shadow-md border ${panel.color} max-w-lg`}
      >
        <h2 className="text-xl font-bold mb-2">{panel.title}</h2>
        <p className="mb-4">{panel.description}</p>
        <Link
          to={panel.link}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Go
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
