"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { supabaseBrowser } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { AxiosResponse } from "axios";

type AdminUser = {
  id: string;
  email: string;
  role: string;
  username?: string;
  full_name?: string;
  image_name?: string;
} | null;

interface AdminAuthContextType {
  admin: AdminUser;
  loading: boolean;
  isAuthenticated: boolean;
  signIn: (email: string, password: string) => Promise<AxiosResponse<unknown>>;
  signOut: () => Promise<unknown>;
  getSession: () => Promise<void>;
}

const AdminAuthContext = createContext<AdminAuthContextType | undefined>(
  undefined,
);

export const AdminAuthProvider = ({ children }: { children: ReactNode }) => {
  const [admin, setAdmin] = useState<AdminUser>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const id = 'jesus-legacy'
  const fetchAdminDetails = async (userId: string) => {
    try {
      const res = await api.post("/admin/user/getById", { id: userId });
      if (res.data?.data) {
        setAdmin(res.data.data);
      }
    } catch (err) {
      console.error("Failed fetching admin details:", err);
      setAdmin(null);
    }
  };

  const getSession = async () => {
    const { data, error } = await supabaseBrowser.auth.getSession();
    if (error) {
      console.error("Session fetch error:", error);
      setAdmin(null);
      return;
    }

    const session = data.session;
    if (session?.user) {
      await fetchAdminDetails(session.user.id);
    } else {
      setAdmin(null);
    }
  };

  useEffect(() => {
    const initAuth = async () => {
      await getSession();
      setLoading(false);
    };
    initAuth();

    const { data: listener } = supabaseBrowser.auth.onAuthStateChange(
      async (_event, session) => {
        if (session?.user) {
          await fetchAdminDetails(session.user.id);
        } else {
          setAdmin(null);
        }
      },
    );

    return () => listener.subscription.unsubscribe();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const signIn = async (email: string, password: string) => {
    const response = await api.post("/admin/login", { email, password });

    if (response.data?.status) {
      const userId = response.data.user.id;
      await fetchAdminDetails(userId);
    }

    return response;
  };

  const signOut = async () => {
    await supabaseBrowser.auth.signOut().then((res) => {
      if (!res.error) {
       router.push(`admin/${id}/login`)
      }
    });
  };

  const isAuthenticated = !!admin;

  return (
    <AdminAuthContext.Provider
      value={{ admin, loading, isAuthenticated, signIn, signOut, getSession }}
    >
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context)
    throw new Error("useAdminAuth must be used within an AdminAuthProvider");
  return context;
};
