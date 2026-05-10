'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Beaker, Plus, Trash2, ExternalLink, LogOut, Clock, Target } from 'lucide-react'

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
  }, [router])

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this simulation?')) {
      const supabase = createClient()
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
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              DrugLab AI
            </span>
          </Link>
          <Button
            variant="ghost"
            onClick={handleLogout}
            className="gap-2"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 pb-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Welcome Section */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-3">Welcome back</h1>
          <p className="text-lg text-foreground/70">
            Run AI-powered drug discovery simulations and discover novel candidates for your target diseases.
          </p>
        </div>

        {/* New Simulation Button */}
        <Link href="/simulator" className="mb-8 inline-block">
          <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            <Plus className="mr-2 w-5 h-5" />
            Start New Simulation
          </Button>
        </Link>

        {/* Simulations List */}
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-6">Your Simulations</h2>
          
          {loading ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                <Beaker className="w-6 h-6 text-primary animate-pulse" />
              </div>
              <p className="text-foreground/60">Loading simulations...</p>
            </div>
          ) : simulations.length === 0 ? (
            <div className="rounded-xl border border-border bg-card p-12 text-center">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <Beaker className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">No simulations yet</h3>
              <p className="text-foreground/70 mb-8 max-w-md mx-auto">
                Start your first drug discovery simulation to discover novel compounds for your target disease.
              </p>
              <Link href="/simulator">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  <Plus className="mr-2 w-5 h-5" />
                  Create Your First Simulation
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid gap-4">
              {simulations.map((sim) => (
                <div key={sim.id} className="group rounded-lg border border-border bg-card hover:border-primary/50 hover:bg-primary/5 transition-all p-6">
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-foreground mb-2 truncate">
                        {sim.title}
                      </h3>
                      {sim.description && (
                        <p className="text-foreground/70 mb-4 line-clamp-2">{sim.description}</p>
                      )}
                      <div className="flex flex-wrap gap-4 text-sm text-foreground/60">
                        <div className="flex items-center gap-2">
                          <Target className="w-4 h-4 text-primary" />
                          <span>{sim.target_disease}</span>
                        </div>
                        {sim.biological_target && (
                          <div className="flex items-center gap-2">
                            <Beaker className="w-4 h-4 text-accent" />
                            <span>{sim.biological_target}</span>
                          </div>
                        )}
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>{new Date(sim.created_at).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/results/${sim.id}`}>
                        <Button variant="outline" size="sm" className="group-hover:border-primary/50">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </Link>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDelete(sim.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
