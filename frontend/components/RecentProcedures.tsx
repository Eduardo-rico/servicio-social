'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import Link from 'next/link'

interface Procedure {
  id: number
  title: string
  status: string
  priority: string
  type: string
  dueDate: string
  createdAt: string
  client: {
    id: number
    businessName: string
    rfc: string
  }
}

const statusColors = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  IN_PROGRESS: 'bg-blue-100 text-blue-800',
  COMPLETED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
  ON_HOLD: 'bg-gray-100 text-gray-800',
}

const priorityColors = {
  LOW: 'bg-gray-100 text-gray-800',
  MEDIUM: 'bg-yellow-100 text-yellow-800',
  HIGH: 'bg-orange-100 text-orange-800',
  URGENT: 'bg-red-100 text-red-800',
}

export default function RecentProcedures() {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProcedures()
  }, [])

  const fetchProcedures = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/procedures?limit=5`)
      setProcedures(response.data)
    } catch (error) {
      toast.error('Error al cargar procedimientos')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="bg-white shadow rounded-lg p-6">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-16 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">Procedimientos Recientes</h3>
          <Link
            href="/procedures"
            className="text-sm font-medium text-conagua-600 hover:text-conagua-500"
          >
            Ver todos
          </Link>
        </div>
        <div className="flow-root">
          <ul className="-my-5 divide-y divide-gray-200">
            {procedures.map((procedure) => (
              <li key={procedure.id} className="py-4">
                <div className="flex items-center space-x-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {procedure.title}
                    </p>
                    <p className="text-sm text-gray-500">
                      Cliente: {procedure.client.businessName}
                    </p>
                    <div className="flex items-center space-x-2 mt-1">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[procedure.status as keyof typeof statusColors]}`}
                      >
                        {procedure.status}
                      </span>
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[procedure.priority as keyof typeof priorityColors]}`}
                      >
                        {procedure.priority}
                      </span>
                    </div>
                  </div>
                  <div className="flex-shrink-0 text-sm text-gray-500">
                    {procedure.dueDate && (
                      <p>Vence: {format(new Date(procedure.dueDate), 'dd/MM/yyyy', { locale: es })}</p>
                    )}
                    <p>Creado: {format(new Date(procedure.createdAt), 'dd/MM/yyyy', { locale: es })}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
        {procedures.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No hay procedimientos recientes</p>
          </div>
        )}
      </div>
    </div>
  )
} 