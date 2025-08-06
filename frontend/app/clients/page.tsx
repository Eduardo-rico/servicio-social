'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import axios from 'axios'
import toast from 'react-hot-toast'
import Sidebar from '@/components/Sidebar'
import ClientList from '@/components/ClientList'
import CreateClientModal from '@/components/CreateClientModal'
import { PlusIcon } from '@heroicons/react/24/outline'

interface Client {
  id: number
  rfc: string
  businessName: string
  contactName: string
  email: string
  phone: string
  address: string
  city: string
  state: string
  zipCode: string
  isActive: boolean
  createdAt: string
  procedures: any[]
}

export default function ClientsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [clients, setClients] = useState<Client[]>([])
  const [loadingClients, setLoadingClients] = useState(true)
  const [showCreateModal, setShowCreateModal] = useState(false)

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      fetchClients()
    }
  }, [user])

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

  const handleClientCreated = () => {
    setShowCreateModal(false)
    fetchClients()
    toast.success('Cliente creado exitosamente')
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
                <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
                <p className="mt-2 text-gray-600">
                  Gestiona los clientes y sus trámites
                </p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="btn-primary flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Nuevo Cliente
              </button>
            </div>
          </div>

          {loadingClients ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-conagua-600"></div>
            </div>
          ) : (
            <ClientList clients={clients} onClientUpdated={fetchClients} />
          )}
        </div>
      </div>

      <CreateClientModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onClientCreated={handleClientCreated}
      />
    </div>
  )
} 