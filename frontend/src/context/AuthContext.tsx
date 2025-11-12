'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { User } from "@/lib/types";
import {
  createAd,
  fetchAds,
  fetchCurrentUser,
  googleLogin,
  loginUser,
  logoutUser,
  registerUser,
  resendVerification,
  setAuthToken,
} from "@/lib/api";
import type { Ad } from "@/lib/types";

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  ads: Ad[];
  refreshAds: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signInWithGoogle: (credential: string) => Promise<void>;
  register: (payload: {
    name: string;
    email: string;
    password: string;
  }) => Promise<void>;
  signOut: () => void;
  postAd: (payload: FormData) => Promise<Ad>;
  resendVerificationEmail: (email: string) => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [ads, setAds] = useState<Ad[]>([]);

  const loadCurrentUser = useCallback(async () => {
    try {
      const result = await fetchCurrentUser();
      if (result.success) {
        setUser(result.user);
      }
    } catch {
      setUser(null);
      setAuthToken(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const refreshAds = useCallback(async () => {
    try {
      const data = await fetchAds();
      setAds(data);
    } catch (error) {
      console.error("Failed to fetch ads", error);
    }
  }, []);

  useEffect(() => {
    const token = typeof window !== "undefined"
      ? window.localStorage.getItem("adfeed-token")
      : null;
    if (token) {
      setAuthToken(token);
      loadCurrentUser();
    } else {
      setLoading(false);
    }
    refreshAds();
  }, [loadCurrentUser, refreshAds]);

  const signIn = useCallback(async (email: string, password: string) => {
    const result = await loginUser({ email, password });
    if (result.success) {
      setUser(result.user);
      await refreshAds();
    }
  }, [refreshAds]);

  const signInWithGoogle = useCallback(async (credential: string) => {
    const result = await googleLogin(credential);
    if (result.success) {
      setUser(result.user);
      await refreshAds();
    }
  }, [refreshAds]);

  const register = useCallback(
    async (payload: { name: string; email: string; password: string }) => {
      await registerUser(payload);
    },
    []
  );

  const resendVerificationEmail = useCallback(async (email: string) => {
    await resendVerification(email);
  }, []);

  const signOut = useCallback(() => {
    logoutUser();
    setUser(null);
  }, []);

  const postAd = useCallback(
    async (payload: FormData) => {
      const ad = await createAd(payload);
      setAds((prev) => [ad, ...prev]);
      return ad;
    },
    []
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      ads,
      refreshAds,
      signIn,
      signInWithGoogle,
      register,
      signOut,
      postAd,
      resendVerificationEmail,
    }),
    [
      user,
      loading,
      ads,
      refreshAds,
      signIn,
      signInWithGoogle,
      register,
      signOut,
      postAd,
      resendVerificationEmail,
    ]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

