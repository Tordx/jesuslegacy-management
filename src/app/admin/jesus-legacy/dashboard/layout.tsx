"use client";

import { ReactNode, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAdminAuth } from "@/context/admin-auth-context";
import { PrimeReactProvider } from "primereact/api";
export default function DashboardLayout({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAdminAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.replace(`/admin/jesus-legacy/login`);
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) return null;

  return (
    <PrimeReactProvider>
      <div className="overflow-scroll">{children}</div>
    </PrimeReactProvider>
  );
}
