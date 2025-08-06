'use client'

import {
  UsersIcon,
  DocumentTextIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
} from '@heroicons/react/24/outline'

interface DashboardStatsProps {
  stats: {
    totalProcedures: number
    pendingProcedures: number
    inProgressProcedures: number
    completedProcedures: number
    urgentProcedures: number
    totalClients: number
  }
}

const stats = [
  {
    name: 'Total Procedimientos',
    value: 'totalProcedures',
    icon: DocumentTextIcon,
    color: 'bg-blue-500',
  },
  {
    name: 'Pendientes',
    value: 'pendingProcedures',
    icon: ClockIcon,
    color: 'bg-yellow-500',
  },
  {
    name: 'En Progreso',
    value: 'inProgressProcedures',
    icon: ClockIcon,
    color: 'bg-orange-500',
  },
  {
    name: 'Completados',
    value: 'completedProcedures',
    icon: CheckCircleIcon,
    color: 'bg-green-500',
  },
  {
    name: 'Urgentes',
    value: 'urgentProcedures',
    icon: ExclamationTriangleIcon,
    color: 'bg-red-500',
  },
  {
    name: 'Total Clientes',
    value: 'totalClients',
    icon: UsersIcon,
    color: 'bg-purple-500',
  },
]

export default function DashboardStats({ stats }: DashboardStatsProps) {
  return (
    <div>
      <h3 className="text-lg font-medium text-gray-900 mb-4">Resumen General</h3>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((item) => {
          const statConfig = stats.find((s) => s.value === item.value)
          if (!statConfig) return null

          const Icon = statConfig.icon
          return (
            <div
              key={item.name}
              className="relative overflow-hidden rounded-lg bg-white px-4 pb-12 pt-5 shadow sm:px-6 sm:pt-6"
            >
              <dt>
                <div className={`absolute rounded-md p-3 ${statConfig.color}`}>
                  <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                </div>
                <p className="ml-16 truncate text-sm font-medium text-gray-500">
                  {item.name}
                </p>
              </dt>
              <dd className="ml-16 flex items-baseline pb-6 sm:pb-7">
                <p className="text-2xl font-semibold text-gray-900">
                  {stats[item.value as keyof typeof stats]}
                </p>
              </dd>
            </div>
          )
        })}
      </div>
    </div>
  )
} 