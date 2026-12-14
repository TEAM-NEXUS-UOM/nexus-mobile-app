import React, { createContext, useState, ReactNode, Children } from "react";

import { login as loginAPI, LoginResponse } from "@/services/authService";

import { saveToken, removeToken } from "@/services/tokenService";

interface User {
  userId: string;
  fullname: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: ()=>Promise<void>;
}

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = async (email: string, password: string) => {
    const data: LoginResponse = await loginAPI(email, password);

    await saveToken(data.accessToken);

    setUser({
      userId: data.userId,
      fullname: data.fullname,
      email: data.email,
    });

    setIsAuthenticated(true);
  };
  const logout = async () => {

    await removeToken();

    setUser(null);
    setIsAuthenticated(false);
  };
  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        logout,
        login,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
