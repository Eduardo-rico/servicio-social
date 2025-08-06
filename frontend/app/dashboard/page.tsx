'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import DashboardStats from '@/components/DashboardStats'
import RecentProcedures from '@/components/RecentProcedures'
import Sidebar from '@/components/Sidebar'

interface DashboardStats {
  totalProcedures: number
  pendingProcedures: number
  inProgressProcedures: number
  completedProcedures: number
  urgentProcedures: number
  totalClients: number
}

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState<DashboardStats | null>(null)
  const [loadingStats, setLoadingStats] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchStats()
    }
  }, [user])

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/procedures/dashboard`)
      setStats(response.data)
    } catch (error) {
      toast.error('Error al cargar estadísticas')
    } finally {
      setLoadingStats(false)
    }
  }

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-conagua-600"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />
      <div className="lg:pl-64">
        <div className="px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Bienvenido, {user.firstName} {user.lastName}
            </h1>
            <p className="mt-2 text-gray-600">
              Panel de control del CRM CONAGUA
            </p>
          </div>

          {loadingStats ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-conagua-600"></div>
            </div>
          ) : (
            <>
              <DashboardStats stats={stats!} />
              <div className="mt-8">
                <RecentProcedures />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
} 