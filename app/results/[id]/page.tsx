'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowLeft, Download, BarChart3, TrendingUp } from 'lucide-react'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import MoleculeViewer from '@/components/MoleculeViewer'

export const dynamic = 'force-dynamic'

interface Simulation {
  id: string
  title: string
  description: string
  target_disease: string
  biological_target: string
  created_at: string
}

interface Compound {
  id: string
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

export default function ResultsPage() {
  const params = useParams()
  const router = useRouter()
  const simulationId = params.id as string
  const [simulation, setSimulation] = useState<Simulation | null>(null)
  const [compounds, setCompounds] = useState<Compound[]>([])
  const [selectedCompound, setSelectedCompound] = useState<Compound | null>(null)
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchData = async () => {
      // Fetch simulation
      const { data: simData, error: simError } = await supabase
        .from('simulations')
        .select('*')
        .eq('id', simulationId)
        .single()

      if (!simError && simData) {
        setSimulation(simData)
      }

      // Fetch compounds
      const { data: compoundData, error: compError } = await supabase
        .from('discovered_compounds')
        .select('*')
        .eq('simulation_id', simulationId)
        .order('binding_affinity', { ascending: true })

      if (!compError && compoundData) {
        setCompounds(compoundData)
        if (compoundData.length > 0) {
          setSelectedCompound(compoundData[0])
        }
      }

      setLoading(false)
    }

    if (simulationId) {
      fetchData()
    }
  }, [simulationId, supabase])

  const downloadResults = () => {
    if (!simulation || compounds.length === 0) return

    const csv = [
      ['Simulation Results', simulation.title],
      ['Disease', simulation.target_disease],
      ['Target', simulation.biological_target || 'N/A'],
      ['Generated Date', new Date().toISOString()],
      [],
      [
        'Compound Name',
        'SMILES',
        'Binding Affinity',
        'Solubility',
        'LogP',
        'Molecular Weight',
        'HBA',
        'HBD',
        'Rotatable Bonds',
        'ADME Score',
        'Toxicity Score',
        'Drug Likeness',
      ],
      ...compounds.map((c) => [
        c.name,
        c.smiles,
        c.binding_affinity,
        c.solubility,
        c.logp,
        c.molecular_weight,
        c.hba,
        c.hbd,
        c.rotatable_bonds,
        c.adme_score,
        c.toxicity_score,
        c.drug_likeness,
      ]),
    ]
      .map((row) => row.join(','))
      .join('\n')

    const blob = new Blob([csv], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${simulation.title.replace(/\s+/g, '_')}_results.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500">Loading results...</div>
        </div>
      </div>
    )
  }

  if (!simulation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-gray-500">Simulation not found</div>
          <Button onClick={() => router.push('/dashboard')} className="mt-4">
            Back to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => router.push('/dashboard')}
            >
              <ArrowLeft size={18} />
            </Button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{simulation.title}</h1>
              <p className="text-gray-600">{simulation.target_disease}</p>
            </div>
          </div>
          <Button
            onClick={downloadResults}
            className="bg-green-600 hover:bg-green-700"
          >
            <Download size={18} className="mr-2" />
            Export CSV
          </Button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-12">
        {compounds.length === 0 ? (
          <Card className="p-12 text-center">
            <BarChart3 className="mx-auto mb-4 text-gray-400" size={48} />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No compounds discovered
            </h3>
            <p className="text-gray-600">
              This simulation hasn&apos;t generated any compounds yet.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Panel - Analysis Charts */}
            <div className="lg:col-span-2 space-y-6">
              {/* Summary Stats */}
              <div className="grid grid-cols-2 gap-4">
                <Card className="p-4 text-center">
                  <div className="text-3xl font-bold text-blue-600">
                    {compounds.length}
                  </div>
                  <p className="text-sm text-gray-600">Compounds Generated</p>
                </Card>
                <Card className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">
                    {Math.max(...compounds.map((c) => c.drug_likeness)).toFixed(1)}
                  </div>
                  <p className="text-sm text-gray-600">Best Drug-Likeness</p>
                </Card>
              </div>

              {/* Binding Affinity Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <TrendingUp size={20} />
                  Binding Affinity Distribution
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={compounds}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis
                      dataKey="name"
                      angle={-45}
                      textAnchor="end"
                      height={100}
                      tick={{ fontSize: 12 }}
                    />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="binding_affinity" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </Card>

              {/* Drug Properties Scatter */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Molecular Weight vs Solubility
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart
                    margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="molecular_weight" />
                    <YAxis type="number" dataKey="solubility" />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter
                      name="Compounds"
                      data={compounds}
                      fill="#8b5cf6"
                    />
                  </ScatterChart>
                </ResponsiveContainer>
              </Card>

              {/* Drug-Likeness Line Chart */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Drug-Likeness Ranking
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={compounds}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} />
                    <YAxis />
                    <Tooltip />
                    <Line
                      type="monotone"
                      dataKey="drug_likeness"
                      stroke="#10b981"
                      strokeWidth={2}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </Card>
            </div>

            {/* Right Panel - Compound Details */}
            <div className="lg:col-span-1">
              <Card className="p-6 sticky top-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">
                  Compounds
                </h3>
                <div className="space-y-3 max-h-96 overflow-y-auto mb-6">
                  {compounds.map((compound) => (
                    <button
                      key={compound.id}
                      onClick={() => setSelectedCompound(compound)}
                      className={`w-full text-left p-3 rounded-lg transition-all ${
                        selectedCompound?.id === compound.id
                          ? 'bg-blue-50 border-2 border-blue-500'
                          : 'bg-gray-50 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      <p className="font-semibold text-gray-900 text-sm">
                        {compound.name}
                      </p>
                      <p className="text-xs text-gray-600 mt-1">
                        Affinity: {compound.binding_affinity.toFixed(2)}
                      </p>
                      <p className="text-xs text-gray-600">
                        Drug-likeness: {compound.drug_likeness.toFixed(2)}
                      </p>
                    </button>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        )}

        {/* Detailed Compound View */}
        {selectedCompound && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Compound Details
            </h2>
            <MoleculeViewer compound={selectedCompound} />
          </div>
        )}
      </main>
    </div>
  )
}
