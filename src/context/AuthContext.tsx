import React, { createContext, useState, ReactNode, Children, useEffect } from "react";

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
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  isLoading :boolean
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

  const [isLoading, setIsLoading] = useState(false);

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

  const checkAuth = async () => {
    try{
      const token = await getToken();

    if (token) {
      console.log(token);
      const data = await checkAuthAPI();
      setUser({
        userId: data.userId,
        fullname: data.fullname,
        email: data.email,
      });
      setIsAuthenticated(true)
    }
    }
    catch(err){
      await removeToken();
      setIsAuthenticated(false);
      setUser(null)
    }
    finally{
      setIsLoading(false);
    }
    
  }

  useEffect(()=>{
    checkAuth()
    console.log("check")
  },[])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        logout,
        login,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
