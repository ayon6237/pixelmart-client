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
      // 1. Try Better Auth session (isolated try/catch so cookie/CORS glitches don't wipe a valid JWT)
      let sessionData = null;
      try {
        const res = await authClient.getSession();
        sessionData = res?.data || null;
      } catch {
        sessionData = null;
      }

      if (sessionData?.user) {
        const sessionToken =
          sessionData?.session?.token || sessionData?.token || "";

        try {
          const jwtRes = await api.post("/api/jwt", { sessionToken });
          if (jwtRes.data?.token && typeof window !== "undefined") {
            localStorage.setItem("pixelmart_jwt", jwtRes.data.token);
          }
          if (jwtRes.data?.user) {
            setUser(jwtRes.data.user);
            return;
          }
        } catch (jwtErr) {
          // If account is blocked (403), force logout immediately
          if (jwtErr?.response?.status === 403) {
            if (typeof window !== "undefined") {
              localStorage.removeItem("pixelmart_jwt");
            }
            setUser(null);
            return;
          }
          // Otherwise fall through to existing localStorage JWT check
          console.error(
            "AuthContext /api/jwt sync warning:",
            jwtErr?.response?.data || jwtErr?.message
          );
        }
      }

      // 2. Fallback: verify existing Express JWT on reload or when cross-site cookies are blocked
      const existingToken =
        typeof window !== "undefined" ? localStorage.getItem("pixelmart_jwt") : null;

      if (existingToken) {
        try {
          const meRes = await api.get("/api/users/me");
          if (meRes.data?.user) {
            setUser(meRes.data.user);
            return;
          }
        } catch (meErr) {
          const status = meErr?.response?.status;
          // Only remove JWT when server explicitly rejects it (expired/invalid/blocked)
          if (status === 401 || status === 403) {
            if (typeof window !== "undefined") {
              localStorage.removeItem("pixelmart_jwt");
            }
          }
          setUser(null);
          return;
        }
      }

      // 3. No valid session or JWT found
      if (typeof window !== "undefined") {
        localStorage.removeItem("pixelmart_jwt");
      }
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
      if (typeof window !== "undefined") {
        localStorage.removeItem("pixelmart_jwt");
      }
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, setUser, loading, refreshUser: syncUserWithBackend, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);