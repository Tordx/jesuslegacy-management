import DashboardContainer from '@/components/container/dashboard'
import DashboardWrapper from '@/components/container/wrapper'
import HomeServices from '@/services/home'
import HomeHeroClient from './client';

async function Page() {
  const res =  await HomeServices.getBanner('home-hero');
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <HomeHeroClient  data={res.data} status={res.status}  />
      </DashboardWrapper>
    </DashboardContainer>
  )
}

export default Page