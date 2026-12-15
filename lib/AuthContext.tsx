"use client";

import React, { useState, useEffect, useContext, createContext } from "react";

interface AuthContextProp {
  access_token: string | null;
  setAccessToken: React.Dispatch<React.SetStateAction<string | null>>;
  refresh_token: string | null;
  setRefreshToken: React.Dispatch<React.SetStateAction<string | null>>;
}

const AuthContext = createContext<AuthContextProp | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [access_token, setAccessToken] = useState<string | null>(null);
  const [refresh_token, setRefreshToken] = useState<string | null>(null);

  return (
    <AuthContext.Provider
      value={{ access_token, setAccessToken, refresh_token, setRefreshToken }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside AuthProvider");
  return context;
};
