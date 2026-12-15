"use client";

import { useState, useEffect, useContext, createContext } from "react";

interface AuthContextProp {
  access_token: string | null;
  setAccessToken: React.Dispatch<React.SetStateAction<string | null>>;
}

const AuthContext = createContext<AuthContextProp | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [access_token, setAccessToken] = useState<string | null>(null);

  return (
    <AuthContext.Provider value={{ access_token, setAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if(!context) throw new Error("")
  return context;
};
