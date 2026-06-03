import DashboardContainer from "@/components/container/dashboard";
import DashboardWrapper from "@/components/container/wrapper";
import React from "react";
import ActivitiesClient from "./client";
import { ActivitiesService } from "@/services/activities";

async function Page() {
  const res = await ActivitiesService.getPaginated(1);
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <ActivitiesClient item={res} />
      </DashboardWrapper>
    </DashboardContainer>
  );
}

export default Page;
