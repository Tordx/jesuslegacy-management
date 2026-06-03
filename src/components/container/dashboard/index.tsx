import { ContainingProp } from "@/types";
import React, { ReactNode } from "react";


const DashboardContainer = ({ children }: ContainingProp) => {
  return <div className="w-full min-h-screen p-10">{children}</div>;
};

export default DashboardContainer;
