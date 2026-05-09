'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Beaker, Plus, Trash2, ExternalLink } from 'lucide-react'

export const dynamic = 'force-dynamic'

interface Simulation {
  id: string
  title: string
  description: string
  target_disease: string
  biological_target: string
  created_at: string
  updated_at: string
}

export default function DashboardPage() {
  const [simulations, setSimulations] = useState<Simulation[]>([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState<any>(null)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      if (!currentUser) {
        router.push('/auth/login')
        return
      }

      // Fetch simulations
      const { data, error } = await supabase
        .from('simulations')
        .select('*')
        .eq('user_id', currentUser.id)
        .order('created_at', { ascending: false })

      if (!error && data) {
        setSimulations(data)
      }
      setLoading(false)
    }

    fetchUser()
  }, [router, supabase])

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this simulation?')) {
      const { error } = await supabase
        .from('simulations')
        .delete()
        .eq('id', id)

      if (!error) {
        setSimulations(simulations.filter(sim => sim.id !== id))
      }
    }
  }

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Beaker className="text-white" size={24} />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">DrugLab AI</h1>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-gray-900 font-medium"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Welcome Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to DrugLab AI</h2>
          <p className="text-gray-600">
            Run AI-powered drug discovery simulations and discover novel candidates for your target diseases.
          </p>
        </div>

        {/* New Simulation Button */}
        <Link href="/simulator" className="mb-8 inline-block">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
            <Plus className="mr-2" size={20} />
            Start New Simulation
          </Button>
        </Link>

        {/* Simulations List */}
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-6">Your Simulations</h3>
          
          {loading ? (
            <div className="text-center text-gray-500">Loading...</div>
          ) : simulations.length === 0 ? (
            <Card className="p-12 text-center">
              <Beaker className="mx-auto mb-4 text-gray-400" size={48} />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No simulations yet</h3>
              <p className="text-gray-600 mb-6">
                Start your first drug discovery simulation to discover novel compounds.
              </p>
              <Link href="/simulator">
                <Button className="bg-blue-600 hover:bg-blue-700">
                  Create First Simulation
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="grid gap-6">
              {simulations.map((sim) => (
                <Card key={sim.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-gray-900 mb-2">
                        {sim.title}
                      </h4>
                      {sim.description && (
                        <p className="text-gray-600 mb-3">{sim.description}</p>
                      )}
                      <div className="flex gap-6 text-sm text-gray-500">
                        <div>
                          <span className="font-medium">Disease:</span> {sim.target_disease}
                        </div>
                        {sim.biological_target && (
                          <div>
                            <span className="font-medium">Target:</span> {sim.biological_target}
                          </div>
                        )}
                        <div>
                          <span className="font-medium">Created:</span>{' '}
                          {new Date(sim.created_at).toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-3 ml-4">
                      <Link href={`/results/${sim.id}`}>
                        <Button variant="outline" size="sm">
                          <ExternalLink size={16} />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(sim.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
