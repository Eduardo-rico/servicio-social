'use client'

import { useState } from 'react'
import axios from 'axios'
import toast from 'react-hot-toast'
import { format } from 'date-fns'
import { es } from 'date-fns/locale'
import { PencilIcon, TrashIcon, EyeIcon } from '@heroicons/react/24/outline'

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

interface ProcedureListProps {
  procedures: Procedure[]
  onProcedureUpdated: () => void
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

const typeLabels = {
  WATER_PERMIT: 'Permiso de Agua',
  SEWAGE_PERMIT: 'Permiso de Alcantarillado',
  CONSTRUCTION_PERMIT: 'Permiso de Construcción',
  ENVIRONMENTAL_IMPACT: 'Impacto Ambiental',
  WATER_QUALITY: 'Calidad del Agua',
  INSPECTION: 'Inspección',
  COMPLIANCE: 'Cumplimiento',
  OTHER: 'Otro',
}

export default function ProcedureList({ procedures, onProcedureUpdated }: ProcedureListProps) {
  const [deletingId, setDeletingId] = useState<number | null>(null)

  const handleDelete = async (id: number) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este procedimiento?')) {
      return
    }

    setDeletingId(id)
    try {
      await axios.delete(`${process.env.NEXT_PUBLIC_API_URL}/procedures/${id}`)
      toast.success('Procedimiento eliminado exitosamente')
      onProcedureUpdated()
    } catch (error) {
      toast.error('Error al eliminar procedimiento')
    } finally {
      setDeletingId(null)
    }
  }

  if (procedures.length === 0) {
    return (
      <div className="bg-white shadow rounded-lg p-6 text-center">
        <p className="text-gray-500">No hay procedimientos registrados</p>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Procedimiento
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Cliente
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Estado
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Prioridad
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Tipo
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Fechas
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {procedures.map((procedure) => (
              <tr key={procedure.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {procedure.title}
                    </div>
                    {procedure.description && (
                      <div className="text-sm text-gray-500 truncate max-w-xs">
                        {procedure.description}
                      </div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm text-gray-900">{procedure.client.businessName}</div>
                    <div className="text-sm text-gray-500">{procedure.client.rfc}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusColors[procedure.status as keyof typeof statusColors]}`}
                  >
                    {procedure.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${priorityColors[procedure.priority as keyof typeof priorityColors]}`}
                  >
                    {procedure.priority}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {typeLabels[procedure.type as keyof typeof typeLabels]}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div>
                    {procedure.dueDate && (
                      <div>Vence: {format(new Date(procedure.dueDate), 'dd/MM/yyyy', { locale: es })}</div>
                    )}
                    <div>Creado: {format(new Date(procedure.createdAt), 'dd/MM/yyyy', { locale: es })}</div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <button
                      className="text-conagua-600 hover:text-conagua-900"
                      title="Ver detalles"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </button>
                    <button
                      className="text-blue-600 hover:text-blue-900"
                      title="Editar"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(procedure.id)}
                      disabled={deletingId === procedure.id}
                      className="text-red-600 hover:text-red-900 disabled:opacity-50"
                      title="Eliminar"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
} 