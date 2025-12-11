import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios"

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Auto check authentication when page loads
  const checkAuth = async () => {
    try {
      await axios.get("/api/v1/user/refresh"); // refresh token
      const res = await axios.get("/api/v1/user/me");
      setUser({ user: res.data.user });

    } catch (err) {
      setUser(null);

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    const res = await axios.post("/api/v1/user/login", { email, password });
    await checkAuth();
    return res.data;
  };

  const register = async (name, email, password) => {
    return await axios.post("/api/v1/user/register", { name, email, password });
  };

  const logout = async () => {
    await axios.get("/api/v1/user/logout");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
