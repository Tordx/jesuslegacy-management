import DashboardContainer from "@/components/container/dashboard";
import DashboardWrapper from "@/components/container/wrapper";
import React from "react";
import MinistriesClient from "./client";
import { MinistriesService } from "@/services/ministries";

async function Page() {
  const res = await MinistriesService.getPaginated(1);
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <MinistriesClient item={res} />
      </DashboardWrapper>
    </DashboardContainer>
  );
}

export default Page;
