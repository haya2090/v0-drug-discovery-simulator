'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Beaker, Loader, ArrowLeft, Zap } from 'lucide-react'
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
  const [error, setError] = useState('')
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      if (!currentUser) {
        router.push('/auth/login')
      }
    }

    fetchUser()
  }, [router])

  const runSimulation = async () => {
    setError('')
    if (!title || !targetDisease || !user) {
      setError('Please fill in title and target disease')
      return
    }

    setLoading(true)

    try {
      const supabase = createClient()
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

      // Call API to generate compounds
      const response = await fetch('/api/generate-compounds', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          targetDisease,
          biologicalTarget,
          simulationId: sim.id,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to generate compounds')
      }

      const data = await response.json()
      setCompounds(data.compounds)
      if (data.compounds.length > 0) {
        setSelectedCompound(data.compounds[0])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
          <Link href="/dashboard" className="flex items-center gap-2">
            <ArrowLeft className="w-5 h-5 text-foreground/70" />
          </Link>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Beaker className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            DrugLab AI
          </span>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="space-y-6">
            <div>
              <h1 className="text-3xl font-bold text-foreground mb-2">Run Simulation</h1>
              <p className="text-foreground/70">
                Configure your drug discovery simulation and generate novel candidates.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Simulation Title
                </label>
                <Input
                  placeholder="e.g., Cancer Cell Line Inhibitor"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  disabled={loading || compounds.length > 0}
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Target Disease
                </label>
                <Input
                  placeholder="e.g., Breast Cancer"
                  value={targetDisease}
                  onChange={(e) => setTargetDisease(e.target.value)}
                  disabled={loading || compounds.length > 0}
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Biological Target (Optional)
                </label>
                <Input
                  placeholder="e.g., EGFR, HER2"
                  value={biologicalTarget}
                  onChange={(e) => setBiologicalTarget(e.target.value)}
                  disabled={loading || compounds.length > 0}
                  className="bg-background border-border"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">
                  Description (Optional)
                </label>
                <textarea
                  placeholder="Add any additional context or notes about this simulation..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  disabled={loading || compounds.length > 0}
                  className="w-full px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                  rows={3}
                />
              </div>

              {error && (
                <div className="p-4 rounded-lg bg-destructive/10 border border-destructive/20">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              )}

              <Button
                onClick={runSimulation}
                disabled={loading}
                size="lg"
                className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                {loading ? (
                  <>
                    <Loader className="w-4 h-4 mr-2 animate-spin" />
                    Generating Compounds...
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Run Simulation
                  </>
                )}
              </Button>

              {compounds.length > 0 && (
                <Link href={`/results/${simulationId}`} className="block">
                  <Button variant="outline" className="w-full">
                    View Full Results & Analysis
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {compounds.length === 0 ? (
              <div className="rounded-xl border border-border bg-card p-8 text-center py-16">
                <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Beaker className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">No Compounds Yet</h3>
                <p className="text-foreground/60">
                  Run a simulation to discover novel drug candidates
                </p>
              </div>
            ) : (
              <>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    Discovered Compounds ({compounds.length})
                  </h2>
                  <p className="text-foreground/70">
                    Select a compound to view detailed properties
                  </p>
                </div>

                {/* Compound List */}
                <div className="space-y-3 max-h-[400px] overflow-y-auto">
                  {compounds.map((compound, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedCompound(compound)}
                      className={`w-full text-left p-4 rounded-lg border transition-all ${
                        selectedCompound === compound
                          ? 'border-primary bg-primary/10'
                          : 'border-border bg-card hover:border-primary/50 hover:bg-primary/5'
                      }`}
                    >
                      <div className="font-medium text-foreground mb-1">
                        {compound.name || `Compound ${idx + 1}`}
                      </div>
                      <div className="text-sm text-foreground/60 truncate">
                        {compound.smiles}
                      </div>
                      <div className="text-xs text-foreground/50 mt-2">
                        Drug-likeness: {(compound.drug_likeness * 100).toFixed(1)}%
                      </div>
                    </button>
                  ))}
                </div>

                {/* Selected Compound Details */}
                {selectedCompound && (
                  <div className="rounded-xl border border-border bg-card p-6 space-y-4">
                    <h3 className="font-semibold text-foreground">
                      {selectedCompound.name || 'Compound Properties'}
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-foreground/60">Binding Affinity</span>
                        <p className="font-medium text-foreground">
                          {selectedCompound.binding_affinity.toFixed(2)} pIC50
                        </p>
                      </div>
                      <div>
                        <span className="text-foreground/60">Solubility</span>
                        <p className="font-medium text-foreground">
                          {selectedCompound.solubility.toFixed(2)} LogS
                        </p>
                      </div>
                      <div>
                        <span className="text-foreground/60">Molecular Weight</span>
                        <p className="font-medium text-foreground">
                          {selectedCompound.molecular_weight.toFixed(1)} g/mol
                        </p>
                      </div>
                      <div>
                        <span className="text-foreground/60">LogP</span>
                        <p className="font-medium text-foreground">
                          {selectedCompound.logp.toFixed(2)}
                        </p>
                      </div>
                      <div>
                        <span className="text-foreground/60">ADME Score</span>
                        <p className="font-medium text-foreground">
                          {(selectedCompound.adme_score * 100).toFixed(1)}%
                        </p>
                      </div>
                      <div>
                        <span className="text-foreground/60">Toxicity</span>
                        <p className="font-medium text-foreground">
                          {(selectedCompound.toxicity_score * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Molecule Viewer */}
        {selectedCompound && (
          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <h2 className="text-xl font-bold text-foreground mb-4">Molecular Structure</h2>
            <div className="h-[400px] rounded-lg overflow-hidden">
              <MoleculeViewer smiles={selectedCompound.smiles} />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
