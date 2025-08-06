'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import Sidebar from '@/components/Sidebar'
import ProcedureList from '@/components/ProcedureList'
import CreateProcedureModal from '@/components/CreateProcedureModal'
import { PlusIcon } from '@heroicons/react/24/outline'

interface Procedure {
  id: number
  title: string
  description: string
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

export default function ProceduresPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [loadingProcedures, setLoadingProcedures] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    type: '',
  })

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchProcedures()
    }
  }, [user, filters])

  const fetchProcedures = async () => {
    try {
      const params = new URLSearchParams()
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params.append(key, value)
      })
      
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/procedures?${params}`)
      setProcedures(response.data)
    } catch (error) {
      toast.error('Error al cargar procedimientos')
    } finally {
      setLoadingProcedures(false)
    }
  }

  const handleProcedureCreated = () => {
    setShowCreateModal(false)
    fetchProcedures()
    toast.success('Procedimiento creado exitosamente')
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
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Procedimientos</h1>
                <p className="mt-2 text-gray-600">
                  Gestiona los trámites y procedimientos
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Nuevo Procedimiento
              </button>
            </div>
          </div>

          {/* Filtros */}
          <div className="bg-white rounded-lg shadow p-4 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Estado
                </label>
                <select
                  value={filters.status}
                  onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                  className="input-field"
                >
                  <option value="">Todos</option>
                  <option value="PENDING">Pendiente</option>
                  <option value="IN_PROGRESS">En Progreso</option>
                  <option value="COMPLETED">Completado</option>
                  <option value="CANCELLED">Cancelado</option>
                  <option value="ON_HOLD">En Espera</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Prioridad
                </label>
                <select
                  value={filters.priority}
                  onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
                  className="input-field"
                >
                  <option value="">Todas</option>
                  <option value="LOW">Baja</option>
                  <option value="MEDIUM">Media</option>
                  <option value="HIGH">Alta</option>
                  <option value="URGENT">Urgente</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo
                </label>
                <select
                  value={filters.type}
                  onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                  className="input-field"
                >
                  <option value="">Todos</option>
                  <option value="WATER_PERMIT">Permiso de Agua</option>
                  <option value="SEWAGE_PERMIT">Permiso de Alcantarillado</option>
                  <option value="CONSTRUCTION_PERMIT">Permiso de Construcción</option>
                  <option value="ENVIRONMENTAL_IMPACT">Impacto Ambiental</option>
                  <option value="WATER_QUALITY">Calidad del Agua</option>
                  <option value="INSPECTION">Inspección</option>
                  <option value="COMPLIANCE">Cumplimiento</option>
                  <option value="OTHER">Otro</option>
                </select>
              </div>
            </div>
          </div>

          {loadingProcedures ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-conagua-600"></div>
            </div>
          ) : (
            <ProcedureList procedures={procedures} onProcedureUpdated={fetchProcedures} />
          )}
        </div>
      </div>

      <CreateProcedureModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onProcedureCreated={handleProcedureCreated}
      />
    </div>
  )
} 