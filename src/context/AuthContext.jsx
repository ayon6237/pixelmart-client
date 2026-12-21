"use client";

import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { authClient } from "@/lib/auth-client";
import api from "@/lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const syncUserWithBackend = useCallback(async () => {
    try {
      const { data: sessionData } = await authClient.getSession();

      if (sessionData?.user) {
        // Issue Express JWT from verified Better Auth session
        const jwtRes = await api.post("/api/jwt");
        if (jwtRes.data?.token) {
          localStorage.setItem("pixelmart_jwt", jwtRes.data.token);
        }
        setUser(jwtRes.data?.user || sessionData.user);
        setLoading(false);
        return;
      }

      // Fallback: check existing JWT on reload
      const existingToken =
        typeof window !== "undefined" ? localStorage.getItem("pixelmart_jwt") : null;
      if (existingToken) {
        const meRes = await api.get("/api/users/me");
        if (meRes.data?.user) {
          setUser(meRes.data.user);
          setLoading(false);
          return;
        }
      }

      localStorage.removeItem("pixelmart_jwt");
      setUser(null);
    } catch {
      localStorage.removeItem("pixelmart_jwt");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    syncUserWithBackend();
  }, [syncUserWithBackend]);

  const logout = async () => {
    try {
      await authClient.signOut();
    } catch {
      // Ignore signout errors
    } finally {
      localStorage.removeItem("pixelmart_jwt");
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loading, refreshUser: syncUserWithBackend, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);