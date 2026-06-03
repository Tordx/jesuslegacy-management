import AdminArticleClient from './client'
import DashboardContainer from '@/components/container/dashboard'
import DashboardWrapper from '@/components/container/wrapper'
import ArticleServices from '@/services/articles'

async function Page() {
  const res =  await ArticleServices.getPaginated(1);
  return (
    <DashboardContainer>
      <DashboardWrapper>
        <AdminArticleClient item={res}  />
      </DashboardWrapper>
    </DashboardContainer>
  )
}

export default Page