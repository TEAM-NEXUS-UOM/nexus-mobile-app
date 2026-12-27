import React, {
  createContext,
  useState,
  ReactNode,
  Children,
  useEffect,
} from "react";

import {
  login as loginAPI,
  LoginResponse,
  checkAuth as checkAuthAPI,
} from "@/services/authService";

import { saveToken, removeToken, getToken } from "@/services/tokenService";

interface User {
  userId: string;
  fullname: string;
  email: string;
  role:string
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading: boolean;
}

interface AuthProviderProps {
  children: ReactNode;
}

// Global authentication context
export const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

// Provider managing auth state, login, logout, and session restoration
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  // Authenticate user, save token, and update user state
  const login = async (email: string, password: string) => {
    const data: LoginResponse = await loginAPI(email, password);

    if (data.accessToken) {
      await saveToken(data.accessToken);
    } else {
      throw new Error("Access token is undefined");
    }

    setUser({
      userId: data.userId || "",
      fullname: data.fullName|| "",
      email: data.email|| "",
      role:data.role||"",
    });

    setIsAuthenticated(true);
  };

  // Remove stored token and clear auth state
  const logout = async () => {
    await removeToken();

    setUser(null);
    setIsAuthenticated(false);
  };

  // Restore user session if a valid token is stored
  const checkAuth = async () => {
    try {
      const token = await getToken();

      if (token) {
        console.log(token);
        const data = await checkAuthAPI();
        setUser({
          userId: data.userId,
          fullname: data.fullname,
          email: data.email,
          role: data.role
        });
        setIsAuthenticated(true);
      }
    } catch (err) {
      await removeToken();
      setIsAuthenticated(false);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Check existing session on mount
  useEffect(() => {
    checkAuth();
    console.log("check");
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        logout,
        login,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
