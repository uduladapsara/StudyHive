import { createContext, useEffect, useMemo, useState } from "react";
import authService from "../services/authService";

export const AuthContext = createContext();

const getStoredUser = () => {
  try {
    const saved = localStorage.getItem("studyhive_user");
    return saved ? JSON.parse(saved) : null;
  } catch (error) {
    try {
      localStorage.removeItem("studyhive_user");
    } catch {
      // Ignore storage cleanup failures and continue with in-memory auth state.
    }
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      if (user) localStorage.setItem("studyhive_user", JSON.stringify(user));
      else localStorage.removeItem("studyhive_user");
    } catch {
      // Persisting auth is optional; app should keep working without storage access.
    }
  }, [user]);

  const login = async (formData) => {
    setLoading(true);
    try {
      const res = await authService.login(formData);
      setUser(res.data);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const res = await authService.register(formData);
      setUser(res.data);
      return res;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => setUser(null);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, isAuthenticated: !!user }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};