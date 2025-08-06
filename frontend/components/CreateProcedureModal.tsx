'use client'

import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import axios from 'axios'
import toast from 'react-hot-toast'
import { XMarkIcon } from '@heroicons/react/24/outline'

interface CreateProcedureModalProps {
  isOpen: boolean
  onClose: () => void
  onProcedureCreated: () => void
}

interface Client {
  id: number
  businessName: string
  rfc: string
}

interface ProcedureFormData {
  title: string
  description: string
  status: string
  priority: string
  type: string
  dueDate: string
  notes: string
  clientId: number
}

export default function CreateProcedureModal({ isOpen, onClose, onProcedureCreated }: CreateProcedureModalProps) {
  const [loading, setLoading] = useState(false)
  const [clients, setClients] = useState<Client[]>([])
  const [loadingClients, setLoadingClients] = useState(true)
  
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProcedureFormData>()

  useEffect(() => {
    if (isOpen) {
      fetchClients()
    }
  }, [isOpen])

  const fetchClients = async () => {
    try {
      const response = await axios.get(`${process.env.NEXT_PUBLIC_API_URL}/clients`)
      setClients(response.data)
    } catch (error) {
      toast.error('Error al cargar clientes')
    } finally {
      setLoadingClients(false)
    }
  }

  const onSubmit = async (data: ProcedureFormData) => {
    setLoading(true)
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/procedures`, data)
      reset()
      onProcedureCreated()
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Error al crear procedimiento')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" onClick={handleClose} />

        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full">
          <div className="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-medium text-gray-900">Nuevo Procedimiento</h3>
              <button
                onClick={handleClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título *
                </label>
                <input
                  type="text"
                  {...register('title', { required: 'Título es requerido' })}
                  className="input-field"
                  placeholder="Solicitud de permiso de descarga"
                />
                {errors.title && (
                  <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  {...register('description')}
                  className="input-field"
                  rows={3}
                  placeholder="Descripción detallada del procedimiento"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cliente *
                </label>
                <select
                  {...register('clientId', { required: 'Cliente es requerido' })}
                  className="input-field"
                  disabled={loadingClients}
                >
                  <option value="">Seleccionar cliente</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id}>
                      {client.businessName} - {client.rfc}
                    </option>
                  ))}
                </select>
                {errors.clientId && (
                  <p className="mt-1 text-sm text-red-600">{errors.clientId.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado
                  </label>
                  <select
                    {...register('status')}
                    className="input-field"
                  >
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
                    {...register('priority')}
                    className="input-field"
                  >
                    <option value="LOW">Baja</option>
                    <option value="MEDIUM">Media</option>
                    <option value="HIGH">Alta</option>
                    <option value="URGENT">Urgente</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo *
                </label>
                <select
                  {...register('type', { required: 'Tipo es requerido' })}
                  className="input-field"
                >
                  <option value="">Seleccionar tipo</option>
                  <option value="WATER_PERMIT">Permiso de Agua</option>
                  <option value="SEWAGE_PERMIT">Permiso de Alcantarillado</option>
                  <option value="CONSTRUCTION_PERMIT">Permiso de Construcción</option>
                  <option value="ENVIRONMENTAL_IMPACT">Impacto Ambiental</option>
                  <option value="WATER_QUALITY">Calidad del Agua</option>
                  <option value="INSPECTION">Inspección</option>
                  <option value="COMPLIANCE">Cumplimiento</option>
                  <option value="OTHER">Otro</option>
                </select>
                {errors.type && (
                  <p className="mt-1 text-sm text-red-600">{errors.type.message}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha de Vencimiento
                </label>
                <input
                  type="datetime-local"
                  {...register('dueDate')}
                  className="input-field"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Notas
                </label>
                <textarea
                  {...register('notes')}
                  className="input-field"
                  rows={2}
                  placeholder="Notas adicionales"
                />
              </div>
            </form>
          </div>

          <div className="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
            <button
              type="button"
              onClick={handleSubmit(onSubmit)}
              disabled={loading || loadingClients}
              className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Creando...' : 'Crear Procedimiento'}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="btn-secondary ml-3"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  )
} 