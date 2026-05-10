'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { toast } from 'sonner'
import {
  Beaker,
  Plus,
  Trash2,
  ExternalLink,
  LogOut,
  Clock,
  Target,
  Sparkles,
  TrendingUp,
  Zap,
  BarChart3,
} from 'lucide-react'
import { PageTransition, StaggerContainer, StaggerItem } from '@/components/AnimatedComponents'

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

  useEffect(() => {
    const fetchUser = async () => {
      const supabase = createClient()
      const { data: { user: currentUser } } = await supabase.auth.getUser()
      setUser(currentUser)

      if (!currentUser) {
        router.push('/auth/login')
        return
      }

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
  }, [router])

  const handleDelete = async (id: string) => {
    const supabase = createClient()
    try {
      const { error } = await supabase
        .from('simulations')
        .delete()
        .eq('id', id)

      if (!error) {
        setSimulations(simulations.filter((sim) => sim.id !== id))
        toast.success('Simulation deleted')
      }
    } catch (err) {
      toast.error('Failed to delete simulation')
    }
  }

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const stats = {
    total: simulations.length,
    thisMonth: simulations.filter(
      (s) => new Date(s.created_at).getMonth() === new Date().getMonth()
    ).length,
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
        {/* Animated background elements */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              y: [0, 100, 0],
              x: [0, 50, 0],
            }}
            transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              y: [0, -100, 0],
              x: [0, -50, 0],
            }}
            transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-0 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl"
          />
        </div>

        {/* Navigation */}
        <motion.nav
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => router.push('/dashboard')}
            >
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
            </motion.div>
            <Button variant="ghost" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Sign Out
            </Button>
          </div>
        </motion.nav>

        {/* Main Content */}
        <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          {/* Welcome Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-5xl font-bold text-foreground mb-3 flex items-center gap-3"
            >
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}>
                <Sparkles className="w-10 h-10 text-primary" />
              </motion.div>
              Welcome back
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-foreground/70"
            >
              Run AI-powered drug discovery simulations and discover novel candidates for your target diseases.
            </motion.p>
          </motion.div>

          {/* Stats Cards */}
          {simulations.length > 0 && (
            <StaggerContainer>
              <div className="grid md:grid-cols-2 gap-4 mb-12">
                <StaggerItem>
                  <motion.div whileHover={{ y: -5 }} className="p-6 rounded-lg border border-border bg-gradient-to-br from-primary/10 to-primary/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground/70 mb-1">Total Simulations</p>
                        <motion.p animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-3xl font-bold text-primary">
                          {stats.total}
                        </motion.p>
                      </div>
                      <motion.div animate={{ rotate: 10 }} className="text-4xl">📊</motion.div>
                    </div>
                  </motion.div>
                </StaggerItem>

                <StaggerItem>
                  <motion.div whileHover={{ y: -5 }} className="p-6 rounded-lg border border-border bg-gradient-to-br from-accent/10 to-accent/5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground/70 mb-1">This Month</p>
                        <motion.p animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }} className="text-3xl font-bold text-accent">
                          {stats.thisMonth}
                        </motion.p>
                      </div>
                      <motion.div animate={{ rotate: -10 }} className="text-4xl">🚀</motion.div>
                    </div>
                  </motion.div>
                </StaggerItem>
              </div>
            </StaggerContainer>
          )}

          {/* New Simulation Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <Link href="/simulator">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold">
                  <Plus className="mr-2 w-5 h-5" />
                  Start New Simulation
                </Button>
              </motion.div>
            </Link>
          </motion.div>

          {/* Simulations List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h2 className="text-2xl font-bold text-foreground mb-6">Your Simulations</h2>

            {loading ? (
              <motion.div
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="text-center py-12"
              >
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }} className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                  <Beaker className="w-6 h-6 text-primary" />
                </motion.div>
                <p className="text-foreground/60">Loading simulations...</p>
              </motion.div>
            ) : simulations.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-border bg-card p-12 text-center"
              >
                <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 2, repeat: Infinity }} className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                  <Beaker className="w-8 h-8 text-primary" />
                </motion.div>
                <h3 className="text-xl font-semibold text-foreground mb-3">No simulations yet</h3>
                <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                  Start your first drug discovery simulation to discover novel compounds for your target disease.
                </p>
                <Link href="/simulator">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                      <Plus className="mr-2 w-5 h-5" />
                      Create Your First Simulation
                    </Button>
                  </motion.div>
                </Link>
              </motion.div>
            ) : (
              <StaggerContainer staggerDelay={0.05}>
                <div className="grid gap-4">
                  {simulations.map((sim, idx) => (
                    <StaggerItem key={sim.id}>
                      <motion.div
                        whileHover={{ scale: 1.01, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
                        className="group rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all p-6"
                      >
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1 min-w-0">
                            <h3 className="text-lg font-semibold text-foreground mb-2 truncate">{sim.title}</h3>
                            {sim.description && (
                              <p className="text-foreground/70 mb-4 line-clamp-2">{sim.description}</p>
                            )}
                            <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                                <Target className="w-4 h-4 text-primary" />
                                <span>{sim.target_disease}</span>
                              </motion.div>
                              {sim.biological_target && (
                                <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                                  <Beaker className="w-4 h-4 text-accent" />
                                  <span>{sim.biological_target}</span>
                                </motion.div>
                              )}
                              <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
                                <Clock className="w-4 h-4 text-muted-foreground" />
                                <span>{new Date(sim.created_at).toLocaleDateString()}</span>
                              </motion.div>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <Link href={`/results/${sim.id}`}>
                              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                <Button variant="outline" size="sm" className="group-hover:border-primary/50">
                                  <ExternalLink className="w-4 h-4" />
                                </Button>
                              </motion.div>
                            </Link>
                            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDelete(sim.id)}
                                className="text-destructive hover:text-destructive"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </motion.div>
                          </div>
                        </div>
                      </motion.div>
                    </StaggerItem>
                  ))}
                </div>
              </StaggerContainer>
            )}
          </motion.div>
        </main>
      </div>
    </PageTransition>
  )
}
