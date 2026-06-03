import DashboardContainer from '@/components/container/dashboard'
import DashboardWrapper from '@/components/container/wrapper'
import HomeServices from '@/services/home'
import HomeBannerClient from './client';

async function Page() {
  const res =  await HomeServices.getBanner('home-banner');
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <HomeBannerClient  item={res.data.banner[0]}  />
      </DashboardWrapper>
    </DashboardContainer>
  )
}

export default Page