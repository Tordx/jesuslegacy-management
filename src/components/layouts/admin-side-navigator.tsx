"use client";

import { useAdminAuth } from "@/context/admin-auth-context";
import AdminNavigator from "../routing/admin-navigator";
import { ADMIN_NAVIGATION_LINKS } from "@/constants";
import Button from "../molecules/buttons";
import { useState } from "react";

const AdminSideNavigator = () => {
  const { admin, isAuthenticated, signOut } = useAdminAuth();
  const [hover, setHover] = useState(false);
  if (!isAuthenticated) return null;
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="group flex flex-col w-18 transition-all duration-300 hover:w-65 h-screen bg-[#171717]"
    >
      <AdminNavigator
        hover={hover}
        item={ADMIN_NAVIGATION_LINKS[admin!.role]}
      />
      <div className="p-4 opacity-0 translate-x-0 transition-all duration-50 group-hover:opacity-100 group-hover:duration-750">
        <Button className="w-full" onClick={signOut}>
          Log Out
        </Button>
      </div>
    </div>
  );
};

export default AdminSideNavigator;
