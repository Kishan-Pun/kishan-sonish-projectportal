"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type Role = "student" | "teacher" | null;

interface AuthContextType {
  user: string | null;
  role: Role;
  login: (email: string, password: string, role: Role) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  role: null,
  login: () => {},
  logout: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<string | null>(null);
  const [role, setRole] = useState<Role>(null);

  const login = (email: string, password: string, userRole: Role) => {
    // For demo purposes, fake login
    setUser(email);
    setRole(userRole);
  };

  const logout = () => {
    setUser(null);
    setRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
