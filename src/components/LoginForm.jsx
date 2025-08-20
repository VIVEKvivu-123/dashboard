import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import toast from "react-hot-toast";

const LoginForm = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      const res = login(username.trim(), password.trim());
      if (!res.success) toast.error(res.message);
      else toast.success(res.message);
      setLoading(false);
    }, 1000);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-8 rounded-2xl shadow-lg w-96 space-y-4"
    >
      <h2 className="text-2xl font-bold text-center text-gray-800">
        🔐 ERP Dashboard Login
      </h2>

      <input
        type="text"
        placeholder="Username"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password"
        className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:bg-gray-400"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Login"}
      </button>

      <p className="text-sm text-gray-500 text-center">
        Try: <b>admin</b> / <b>manager</b> / <b>employee</b> <br />
        Password: <b>123</b>
      </p>
    </form>
  );
};

export default LoginForm;
