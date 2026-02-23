import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Check session on mount
  useEffect(() => {
    const session = JSON.parse(localStorage.getItem("session"));

    if (session && Date.now() < session.expiresAt) {
      const storedUser = JSON.parse(localStorage.getItem("user"));
      setUser(storedUser);
    } else {
      logout();
    }
  }, []);

  const register = (data) => {
    localStorage.setItem("user", JSON.stringify(data));
  };

  const login = (email, password) => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) return { success: false, message: "No user found" };

    if (storedUser.email === email && storedUser.password === password) {
      const session = {
        email,
        expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
      };

      localStorage.setItem("session", JSON.stringify(session));
      setUser(storedUser);

      return { success: true };
    }

    return { success: false, message: "Invalid credentials" };
  };

  const logout = () => {
    localStorage.removeItem("session");
    setUser(null);
  };
  const updateUser = (updatedData) => {
  localStorage.setItem("user", JSON.stringify(updatedData));
  setUser(updatedData);
};

  return (
    <AuthContext.Provider value={{ user, register, login, logout, updateUser}}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);