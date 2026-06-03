import AdminHomeClient from './client'
import DashboardContainer from '@/components/container/dashboard'
import DashboardWrapper from '@/components/container/wrapper'
import HomeServices from '@/services/home'

async function Page() {
  const res =  await HomeServices.getPaginated(1);
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <AdminHomeClient item={res}  />
      </DashboardWrapper>
    </DashboardContainer>
  )
}

export default Page