'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Beaker, Loader } from 'lucide-react'
import MoleculeViewer from '@/components/MoleculeViewer'

export const dynamic = 'force-dynamic'

interface DiscoveredCompound {
  smiles: string
  name: string
  binding_affinity: number
  solubility: number
  logp: number
  molecular_weight: number
  hba: number
  hbd: number
  rotatable_bonds: number
  adme_score: number
  toxicity_score: number
  drug_likeness: number
}

export default function SimulatorPage() {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [targetDisease, setTargetDisease] = useState('')
  const [biologicalTarget, setBiologicalTarget] = useState('')
  const [loading, setLoading] = useState(false)
  const [compounds, setCompounds] = useState<DiscoveredCompound[]>([])
  const [selectedCompound, setSelectedCompound] = useState<DiscoveredCompound | null>(null)
  const [user, setUser] = useState<any>(null)
  const [simulationId, setSimulationId] = useState<string>('')
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      if (!currentUser) {
        router.push('/auth/login')
      }
    }

    fetchUser()
  }, [router, supabase])

  const runSimulation = async () => {
    if (!title || !targetDisease || !user) {
      alert('Please fill in the required fields')
      return
    }

    setLoading(true)

    try {
      // Create simulation record
      const { data: simData, error: simError } = await supabase
        .from('simulations')
        .insert({
          user_id: user.id,
          title,
          description,
          target_disease: targetDisease,
          biological_target: biologicalTarget,
        })
        .select()

      if (simError || !simData || simData.length === 0) {
        throw new Error('Failed to create simulation')
      }

      const sim = simData[0]
      setSimulationId(sim.id)

      // Call AI API to generate drug candidates
      const response = await fetch('/api/generate-compounds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetDisease,
          biologicalTarget,
          simulationId: sim.id,
          numberOfCandidates: 5,
        }),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate compounds')
      }

      setCompounds(result.compounds)
      if (result.compounds.length > 0) {
        setSelectedCompound(result.compounds[0])
      }
    } catch (error) {
      console.error('Simulation error:', error)
      alert('Failed to run simulation. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg">
            <Beaker className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold text-gray-900">DrugLab AI Simulator</h1>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Input Section */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Simulation Setup</h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Simulation Title *
                  </label>
                  <Input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., COVID-19 Protease Inhibitor"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your research goal..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Target Disease *
                  </label>
                  <Input
                    value={targetDisease}
                    onChange={(e) => setTargetDisease(e.target.value)}
                    placeholder="e.g., Cancer, Diabetes, Alzheimer's"
                    disabled={loading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Biological Target
                  </label>
                  <Input
                    value={biologicalTarget}
                    onChange={(e) => setBiologicalTarget(e.target.value)}
                    placeholder="e.g., SARS-CoV-2 Main Protease"
                    disabled={loading}
                  />
                </div>

                <Button
                  onClick={runSimulation}
                  disabled={loading}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader className="mr-2 animate-spin" size={18} />
                      Running Simulation...
                    </>
                  ) : (
                    'Run Simulation'
                  )}
                </Button>

                {simulationId && (
                  <Button
                    onClick={() => router.push(`/results/${simulationId}`)}
                    variant="outline"
                    className="w-full"
                  >
                    View Results
                  </Button>
                )}
              </div>
            </Card>
          </div>

          {/* Results Section */}
          <div className="lg:col-span-2">
            {compounds.length === 0 ? (
              <Card className="p-12 text-center">
                <Beaker className="mx-auto mb-4 text-gray-400" size={48} />
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Ready to discover new drugs?
                </h3>
                <p className="text-gray-600">
                  Fill in the simulation parameters and click &quot;Run Simulation&quot; to start AI-powered drug discovery.
                </p>
              </Card>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    Discovered Compounds ({compounds.length})
                  </h2>
                  <div className="grid grid-cols-1 gap-3 max-h-96 overflow-y-auto">
                    {compounds.map((compound, idx) => (
                      <Card
                        key={idx}
                        className={`p-4 cursor-pointer transition-all ${
                          selectedCompound?.smiles === compound.smiles
                            ? 'bg-blue-50 border-2 border-blue-500'
                            : 'hover:shadow-md'
                        }`}
                        onClick={() => setSelectedCompound(compound)}
                      >
                        <h4 className="font-semibold text-gray-900">{compound.name}</h4>
                        <p className="text-xs text-gray-600 mt-1 break-all">{compound.smiles}</p>
                        <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                          <div className="text-gray-600">
                            <span className="font-medium">Affinity:</span> {compound.binding_affinity.toFixed(2)}
                          </div>
                          <div className="text-gray-600">
                            <span className="font-medium">MW:</span> {compound.molecular_weight.toFixed(1)}
                          </div>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>

                {selectedCompound && (
                  <MoleculeViewer compound={selectedCompound} />
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
