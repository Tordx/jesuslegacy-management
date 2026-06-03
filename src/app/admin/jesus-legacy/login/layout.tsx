'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAdminAuth } from '@/context/admin-auth-context'

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, loading } = useAdminAuth()
  const router = useRouter()
  useEffect(() => {
    if (!loading && isAuthenticated) {
      router.push(`dashboard`)
    }
  }, [isAuthenticated, loading, router])

  if (loading) return null

  return <>{!isAuthenticated && children}</>
}
