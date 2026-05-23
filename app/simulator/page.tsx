'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import MoleculeViewer from '@/components/MoleculeViewer'
import ExtremophileDatabase from '@/components/ExtremophileDatabase'
import HumanizationPipeline from '@/components/HumanizationPipeline'
import ClinicalApplications from '@/components/ClinicalApplications'
import {
  PageTransition,
  StaggerContainer,
  StaggerItem,
  SlideInFromLeft,
  SlideInFromRight,
} from '@/components/AnimatedComponents'
import {
  ArrowLeft,
  ArrowRight,
  Beaker,
  Brain,
  Check,
  Filter,
  LogOut,
  Microscope,
  Search,
  Sparkles,
  Target,
  Zap,
  Dna as DNAIcon,
} from 'lucide-react'

export const dynamic = 'force-dynamic'

interface DiscoveredCompound {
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

const DISEASES = ['Cancer', 'Diabetes', 'Alzheimer\'s', 'COVID-19', 'HIV', 'Hypertension', 'Arthritis', 'Parkinson\'s']
const TARGETS = ['EGFR', 'mTOR', 'TP53', 'KRAS', 'BRCA1', 'NF-κB', 'HER2', 'PCSK9']

export default function SimulatorPage() {
  const [mode, setMode] = useState<'standard' | 'extremophile'>('standard')
  const [step, setStep] = useState(1)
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
  const [progress, setProgress] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterDrugLikeness, setFilterDrugLikeness] = useState(0)
  const [sortBy, setSortBy] = useState<'drug_likeness' | 'binding_affinity' | 'toxicity'>('drug_likeness')
  const router = useRouter()

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      if (!currentUser) {
        router.push('/auth/login')
      } else {
        setUser(currentUser)
      }
    }
    fetchUser()
  }, [router])

  const runSimulation = async () => {
    setError('')
    if (!title || !targetDisease || !user) {
      setError('Please fill in title and target disease')
      toast.error('Please fill in all required fields')
      return
    }

    setLoading(true)
    setProgress(10)
    setStep(2)
    toast.loading('Starting simulation...')

    try {
      const supabase = createClient()

      const progressInterval = setInterval(() => {
        setProgress((p) => Math.min(p + Math.random() * 20, 90))
      }, 500)

      const { data: simData, error: simError } = await supabase
        .from('simulations')
        .insert({
          user_id: user.id,
          title,
          description,
          target_disease: targetDisease,
          biological_target: biologicalTarget || null,
        })
        .select()

      if (simError) throw simError

      const sim = simData[0]
      setSimulationId(sim.id)
      setProgress(30)

      const response = await fetch('/api/generate-compounds', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          disease: targetDisease,
          target: biologicalTarget,
          simulationId: sim.id,
        }),
      })

      if (!response.ok) throw new Error('Failed to generate compounds')

      const { compounds: generatedCompounds } = await response.json()
      setProgress(80)

      const { error: compError } = await supabase
        .from('discovered_compounds')
        .insert(
          generatedCompounds.map((compound: any) => ({
            simulation_id: sim.id,
            smiles: compound.smiles,
            name: compound.name,
            binding_affinity: compound.binding_affinity,
            solubility: compound.solubility,
            logp: compound.logp,
            molecular_weight: compound.molecular_weight,
            hba: compound.hba,
            hbd: compound.hbd,
            rotatable_bonds: compound.rotatable_bonds,
            adme_score: compound.adme_score,
            toxicity_score: compound.toxicity_score,
            drug_likeness: compound.drug_likeness,
          }))
        )

      clearInterval(progressInterval)
      setProgress(100)
      setCompounds(generatedCompounds)
      setStep(3)

      setTimeout(() => {
        toast.success('Simulation completed successfully!')
      }, 500)
    } catch (err: any) {
      setError(err.message)
      toast.error(`Error: ${err.message}`)
      setLoading(false)
      setStep(1)
    }
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const filteredCompounds = compounds
    .filter((c) => c.drug_likeness >= filterDrugLikeness)
    .filter((c) =>
      searchQuery === '' ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.smiles.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'drug_likeness') return b.drug_likeness - a.drug_likeness
      if (sortBy === 'binding_affinity') return b.binding_affinity - a.binding_affinity
      return a.toxicity_score - b.toxicity_score
    })

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <Link href="/dashboard" className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center"
              >
                <Beaker className="w-5 h-5 text-white" />
              </motion.div>
              <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                DrugLab AI
              </span>
            </Link>
            <Button variant="ghost" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </motion.nav>

        <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Mode Selector */}
          <div className="mb-8 flex gap-3">
            <Button
              onClick={() => { setMode('standard'); setStep(1) }}
              className={`flex items-center gap-2 ${mode === 'standard' ? 'bg-gradient-to-r from-primary to-accent' : 'bg-muted text-foreground/70 hover:text-foreground'}`}
            >
              <Beaker className="w-4 h-4" />
              Standard Mode
            </Button>
            <Button
              onClick={() => { setMode('extremophile'); setStep(1) }}
              className={`flex items-center gap-2 ${mode === 'extremophile' ? 'bg-gradient-to-r from-primary to-accent' : 'bg-muted text-foreground/70 hover:text-foreground'}`}
            >
              <DNAIcon className="w-4 h-4" />
              Extremophile Engine
            </Button>
          </div>

          {/* Extremophile Mode */}
          {mode === 'extremophile' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }} className="space-y-12 mb-12">
              <ExtremophileDatabase />
              <HumanizationPipeline />
              <ClinicalApplications />
            </motion.div>
          )}

          {/* Standard Mode */}
          {mode === 'standard' && (
            <>
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
            <div className="flex items-center justify-between mb-6">
              {[1, 2, 3].map((s, idx) => (
                <div key={s} className="flex items-center">
                  <motion.div
                    animate={{
                      scale: step >= s ? 1.1 : 1,
                      backgroundColor: step >= s ? 'var(--color-primary)' : 'var(--color-muted)',
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white relative"
                  >
                    {step > s ? <Check className="w-6 h-6" /> : s}
                  </motion.div>
                  {idx < 2 && (
                    <motion.div
                      animate={{
                        scaleX: step > s ? 1 : 0,
                      }}
                      transition={{ duration: 0.4 }}
                      className="w-12 h-1 bg-primary mx-2 origin-left"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-sm text-foreground/70">
              <span>Setup</span>
              <span>Running</span>
              <span>Results</span>
            </div>
          </motion.div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Create New Simulation</h1>
                  <p className="text-foreground/70">Set up parameters for your drug discovery simulation</p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <StaggerContainer>
                    <StaggerItem>
                      <motion.div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">
                          Simulation Title <span className="text-destructive">*</span>
                        </label>
                        <input
                          type="text"
                          value={title}
                          onChange={(e) => setTitle(e.target.value)}
                          placeholder="e.g., Cancer Drug Discovery 2024"
                          className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>
                    </StaggerItem>

                    <StaggerItem>
                      <motion.div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">Description</label>
                        <input
                          type="text"
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          placeholder="Optional description"
                          className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>
                    </StaggerItem>

                    <StaggerItem>
                      <motion.div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">
                          Target Disease <span className="text-destructive">*</span>
                        </label>
                        <select
                          value={targetDisease}
                          onChange={(e) => setTargetDisease(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Select a disease...</option>
                          {DISEASES.map((d) => (
                            <option key={d} value={d}>
                              {d}
                            </option>
                          ))}
                        </select>
                      </motion.div>
                    </StaggerItem>

                    <StaggerItem>
                      <motion.div className="space-y-2">
                        <label className="block text-sm font-medium text-foreground">
                          Biological Target
                        </label>
                        <select
                          value={biologicalTarget}
                          onChange={(e) => setBiologicalTarget(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="">Select a target...</option>
                          {TARGETS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </motion.div>
                    </StaggerItem>
                  </StaggerContainer>
                </div>

                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm"
                  >
                    {error}
                  </motion.div>
                )}

                <motion.div className="flex gap-4">
                  <Link href="/dashboard">
                    <Button variant="outline">Cancel</Button>
                  </Link>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button
                      onClick={runSimulation}
                      disabled={!title || !targetDisease}
                      className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
                    >
                      <Sparkles className="w-4 h-4 mr-2" />
                      Run Simulation
                    </Button>
                  </motion.div>
                </motion.div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="flex flex-col items-center justify-center min-h-[500px] space-y-8"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="w-16 h-16 rounded-full border-4 border-primary/20 border-t-primary"
                />
                <div className="text-center space-y-4">
                  <h2 className="text-2xl font-bold text-foreground">Running Simulation</h2>
                  <p className="text-foreground/70">Generating drug candidates using AI...</p>
                </div>
                <motion.div className="w-full max-w-md h-2 bg-muted rounded-full overflow-hidden">
                  <motion.div
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    className="h-full bg-gradient-to-r from-primary to-accent"
                  />
                </motion.div>
                <p className="text-foreground/60">{Math.round(progress)}%</p>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-8"
              >
                <div>
                  <h1 className="text-3xl font-bold text-foreground mb-2">Simulation Results</h1>
                  <p className="text-foreground/70">
                    Found {filteredCompounds.length} compounds matching your criteria
                  </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <div className="lg:col-span-1 space-y-4">
                    <div className="sticky top-24 space-y-4">
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="relative"
                      >
                        <Search className="absolute left-3 top-3 w-4 h-4 text-foreground/50" />
                        <input
                          type="text"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Search compounds..."
                          className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card text-foreground placeholder:text-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                          <Filter className="w-4 h-4" />
                          Drug-likeness Filter
                        </label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={filterDrugLikeness}
                          onChange={(e) => setFilterDrugLikeness(Number(e.target.value))}
                          className="w-full"
                        />
                        <p className="text-xs text-foreground/60">{filterDrugLikeness}% minimum</p>
                      </motion.div>

                      <motion.div className="space-y-2">
                        <label className="text-sm font-medium text-foreground">Sort by</label>
                        <select
                          value={sortBy}
                          onChange={(e) => setSortBy(e.target.value as any)}
                          className="w-full px-3 py-2 rounded-lg border border-border bg-card text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                        >
                          <option value="drug_likeness">Drug-likeness (High to Low)</option>
                          <option value="binding_affinity">Binding Affinity (High to Low)</option>
                          <option value="toxicity">Toxicity (Low to High)</option>
                        </select>
                      </motion.div>
                    </div>

                    <StaggerContainer staggerDelay={0.05}>
                      <div className="space-y-2 max-h-[600px] overflow-y-auto">
                        {filteredCompounds.map((compound, idx) => (
                          <StaggerItem key={compound.id}>
                            <motion.div
                              whileHover={{ x: 5 }}
                              onClick={() => setSelectedCompound(compound)}
                              className={`p-3 rounded-lg cursor-pointer border transition-all ${
                                selectedCompound?.id === compound.id
                                  ? 'border-primary bg-primary/10'
                                  : 'border-border hover:border-primary/50'
                              }`}
                            >
                              <h4 className="font-medium text-foreground text-sm truncate">{compound.name}</h4>
                              <div className="grid grid-cols-2 gap-1 mt-2 text-xs text-foreground/60">
                                <div>Score: {compound.drug_likeness.toFixed(1)}</div>
                                <div>MW: {compound.molecular_weight.toFixed(1)}</div>
                              </div>
                            </motion.div>
                          </StaggerItem>
                        ))}
                      </div>
                    </StaggerContainer>
                  </div>

                  {selectedCompound && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="lg:col-span-2 space-y-6"
                    >
                      <Card className="p-6 border-primary/20 bg-primary/5">
                        <h3 className="text-xl font-bold text-foreground mb-4">{selectedCompound.name}</h3>

                        <div className="mb-6 rounded-lg overflow-hidden border border-border h-80">
                          <MoleculeViewer compound={selectedCompound} />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">Drug-likeness Score</p>
                            <motion.p animate={{ scale: [1, 1.05, 1] }} className="text-2xl font-bold text-primary">
                              {selectedCompound.drug_likeness.toFixed(1)}%
                            </motion.p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">Binding Affinity</p>
                            <p className="text-2xl font-bold text-accent">
                              {selectedCompound.binding_affinity.toFixed(2)} nM
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">Solubility</p>
                            <p className="text-2xl font-bold text-secondary">
                              {selectedCompound.solubility.toFixed(2)} mg/mL
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">Toxicity Score</p>
                            <p className="text-2xl font-bold text-yellow-500">
                              {selectedCompound.toxicity_score.toFixed(2)}
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">Molecular Weight</p>
                            <p className="text-2xl font-bold">
                              {selectedCompound.molecular_weight.toFixed(1)} g/mol
                            </p>
                          </motion.div>

                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="p-4 rounded-lg bg-card border border-border"
                          >
                            <p className="text-xs text-foreground/60 mb-1">ADME Score</p>
                            <p className="text-2xl font-bold text-primary">
                              {selectedCompound.adme_score.toFixed(2)}
                            </p>
                          </motion.div>
                        </div>

                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 }}
                          className="mt-4 p-3 bg-muted rounded-lg"
                        >
                          <p className="text-xs text-foreground/60 mb-1">SMILES Notation</p>
                          <p className="font-mono text-xs text-foreground break-all">{selectedCompound.smiles}</p>
                        </motion.div>
                      </Card>

                      <motion.div className="flex gap-4">
                        <Link href={`/results/${simulationId}`}>
                          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                            <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                              View Full Analysis
                              <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                          </motion.div>
                        </Link>
                        <Link href="/dashboard">
                          <Button variant="outline">Back to Dashboard</Button>
                        </Link>
                      </motion.div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
            </>
          )}
        </main>
      </div>
    </PageTransition>
  )
}
