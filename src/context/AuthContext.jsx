import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext();

const ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  EMPLOYEE: "employee",
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Persist login
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const navigate = useNavigate();

  const login = (username, password) => {
    if (password !== "123") {
      return { success: false, message: "❌ Wrong password" };
    }

    let role = null;
    if (username === "admin") role = ROLES.ADMIN;
    else if (username === "manager") role = ROLES.MANAGER;
    else if (username === "employee") role = ROLES.EMPLOYEE;
    else return { success: false, message: "❌ User not found" };

    const newUser = { username, role };
    setUser(newUser);
    localStorage.setItem("user", JSON.stringify(newUser));
    navigate("/dashboard");
    return { success: true, message: "✅ Login successful!" };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    navigate("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, ROLES }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
