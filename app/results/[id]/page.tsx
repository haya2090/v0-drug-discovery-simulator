'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  ArrowLeft,
  Download,
  BarChart3,
  TrendingUp,
  Target,
  Zap,
  Award,
  LogOut,
  Beaker,
} from 'lucide-react'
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
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
} from 'recharts'
import Link from 'next/link'
import MoleculeViewer from '@/components/MoleculeViewer'
import { PageTransition, StaggerContainer, StaggerItem } from '@/components/AnimatedComponents'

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

  useEffect(() => {
    const fetchData = async () => {
      const supabase = createClient()
      const { data: simData, error: simError } = await supabase
        .from('simulations')
        .select('*')
        .eq('id', simulationId)
        .single()

      if (!simError && simData) {
        setSimulation(simData)
      }

      const { data: compoundData, error: compError } = await supabase
        .from('discovered_compounds')
        .select('*')
        .eq('simulation_id', simulationId)
        .order('drug_likeness', { ascending: false })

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
  }, [simulationId])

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
    toast.success('Results exported successfully!')
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <motion.div
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-center"
        >
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
            <Beaker className="w-12 h-12 text-primary mx-auto mb-4" />
          </motion.div>
          <p className="text-foreground/60">Loading results...</p>
        </motion.div>
      </div>
    )
  }

  if (!simulation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <p className="text-foreground/60 mb-4">Simulation not found</p>
          <Link href="/dashboard">
            <Button>Back to Dashboard</Button>
          </Link>
        </motion.div>
      </div>
    )
  }

  const stats = {
    total: compounds.length,
    avgDrugLikeness: (compounds.reduce((sum, c) => sum + c.drug_likeness, 0) / compounds.length).toFixed(1),
    bestBinding: Math.max(...compounds.map((c) => c.binding_affinity)).toFixed(2),
    avgMolWeight: (compounds.reduce((sum, c) => sum + c.molecular_weight, 0) / compounds.length).toFixed(1),
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Header */}
        <motion.header
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <Link href="/dashboard">
                  <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <ArrowLeft className="w-5 h-5 text-foreground hover:text-primary transition-colors" />
                  </motion.button>
                </Link>
                <div>
                  <h1 className="text-2xl font-bold text-foreground">{simulation.title}</h1>
                  <p className="text-sm text-foreground/70">{simulation.target_disease}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={downloadResults}
                    className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Export Results
                  </Button>
                </motion.div>
                <Button variant="ghost" onClick={handleLogout} className="gap-2">
                  <LogOut className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {compounds.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-card p-12 text-center"
            >
              <BarChart3 className="mx-auto mb-4 text-foreground/40 w-12 h-12" />
              <h3 className="text-lg font-semibold text-foreground mb-2">No compounds discovered</h3>
              <p className="text-foreground/60">This simulation hasn&apos;t generated any compounds yet.</p>
            </motion.div>
          ) : (
            <div className="space-y-12">
              {/* Summary Stats */}
              <StaggerContainer>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { icon: Target, label: 'Total Compounds', value: stats.total, color: 'from-primary/20 to-primary/10' },
                    { icon: Award, label: 'Avg Drug-Likeness', value: `${stats.avgDrugLikeness}%`, color: 'from-accent/20 to-accent/10' },
                    { icon: TrendingUp, label: 'Best Binding', value: stats.bestBinding, color: 'from-secondary/20 to-secondary/10' },
                    { icon: Zap, label: 'Avg Mol Weight', value: `${stats.avgMolWeight}`, color: 'from-yellow-500/20 to-yellow-600/10' },
                  ].map((stat, idx) => (
                    <StaggerItem key={idx}>
                      <motion.div
                        whileHover={{ y: -5 }}
                        className={`p-6 rounded-lg border border-border bg-gradient-to-br ${stat.color}`}
                      >
                        <motion.div whileHover={{ rotate: 10 }} className="text-2xl mb-2">
                          <stat.icon className="w-6 h-6 text-primary" />
                        </motion.div>
                        <p className="text-xs text-foreground/70 mb-1">{stat.label}</p>
                        <motion.p animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-2xl font-bold text-foreground">
                          {stat.value}
                        </motion.p>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>

              {/* Charts Grid */}
              <div className="grid lg:grid-cols-3 gap-8">
                {/* Left Column - Visualizations */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Binding Affinity Chart */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-bold text-foreground mb-6 flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-primary" />
                      Binding Affinity Distribution
                    </h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={compounds}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12, fill: 'var(--color-foreground)' }} />
                        <YAxis tick={{ fill: 'var(--color-foreground)' }} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                        <Bar dataKey="binding_affinity" fill="var(--color-primary)" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </motion.div>

                  {/* Molecular Weight vs Solubility */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-bold text-foreground mb-6">Molecular Weight vs Solubility</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis type="number" dataKey="molecular_weight" tick={{ fill: 'var(--color-foreground)' }} />
                        <YAxis type="number" dataKey="solubility" tick={{ fill: 'var(--color-foreground)' }} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                        <Scatter name="Compounds" data={compounds} fill="var(--color-accent)" />
                      </ScatterChart>
                    </ResponsiveContainer>
                  </motion.div>

                  {/* Drug-Likeness Ranking */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="rounded-lg border border-border bg-card p-6"
                  >
                    <h3 className="text-lg font-bold text-foreground mb-6">Drug-Likeness Ranking</h3>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={compounds}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                        <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fontSize: 12, fill: 'var(--color-foreground)' }} />
                        <YAxis tick={{ fill: 'var(--color-foreground)' }} />
                        <Tooltip contentStyle={{ backgroundColor: 'var(--color-card)', border: '1px solid var(--color-border)' }} />
                        <Line type="monotone" dataKey="drug_likeness" stroke="var(--color-secondary)" strokeWidth={2} dot={{ fill: 'var(--color-secondary)' }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </motion.div>
                </div>

                {/* Right Column - Compound List */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5 }}
                  className="rounded-lg border border-border bg-card p-6 h-fit sticky top-24"
                >
                  <h3 className="text-lg font-bold text-foreground mb-4">Top Compounds</h3>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto">
                    <AnimatePresence>
                      {compounds.slice(0, 10).map((compound, idx) => (
                        <motion.button
                          key={compound.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ delay: idx * 0.05 }}
                          onClick={() => setSelectedCompound(compound)}
                          whileHover={{ x: 5 }}
                          className={`w-full text-left p-4 rounded-lg border transition-all ${
                            selectedCompound?.id === compound.id
                              ? 'border-primary bg-primary/10'
                              : 'border-border hover:border-primary/50 hover:bg-primary/5'
                          }`}
                        >
                          <p className="font-semibold text-foreground text-sm truncate">{compound.name}</p>
                          <div className="text-xs text-foreground/60 mt-2 space-y-1">
                            <div>Affinity: {compound.binding_affinity.toFixed(2)}</div>
                            <motion.div animate={{ opacity: [0.6, 1, 0.6] }} transition={{ duration: 2, repeat: Infinity }}>
                              Drug-likeness: {compound.drug_likeness.toFixed(1)}%
                            </motion.div>
                          </div>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </div>
                </motion.div>
              </div>

              {/* Detailed Compound View */}
              {selectedCompound && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="mt-12"
                >
                  <h2 className="text-2xl font-bold text-foreground mb-6">Compound Details</h2>
                  <MoleculeViewer compound={selectedCompound} />
                </motion.div>
              )}
            </div>
          )}
        </main>
      </div>
    </PageTransition>
  )
}
