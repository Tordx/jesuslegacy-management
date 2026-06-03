"use client";
import AdminSideNavigator from "@/components/layouts/admin-side-navigator";
import { AdminAuthProvider } from "@/context/admin-auth-context";
import { notFound, usePathname } from "next/navigation";
import React, { useEffect } from "react";
import { ToastContainer, Bounce } from "react-toastify";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const id = "jesus-legacy";
  const path = usePathname();
  useEffect(() => {
    console.log(id,  path.split("/").at(2))
    if (id !== path.split("/").at(2)) {
      notFound();
    }
  }, [path]);

  return (
    <AdminAuthProvider>
      <main className="min-h-screen overflow-hidden w-full flex flex-row items-center justify-center bg-white font-montserrat">
        <AdminSideNavigator
        />
        <div className="w-full overflow-scroll h-screen">{children}</div>
      </main>
      <ToastContainer
        position="top-left"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </AdminAuthProvider>
  );
}
