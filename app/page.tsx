'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Beaker, Brain, Zap, Target, BarChart3, Sparkles, Flame } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'

export default function Home() {
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const client = createClient()
        const { data: { user } } = await client.auth.getUser()
        
        if (user) {
          router.push('/dashboard')
        } else {
          setIsCheckingAuth(false)
        }
      } catch (error) {
        setIsCheckingAuth(false)
      }
    }

    checkAuth()
  }, [router])

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
            <Sparkles className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <p className="text-foreground/60">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Beaker className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              DrugLab AI
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 w-fit">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">AI-Powered Drug Discovery</span>
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-balance">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Discover Drugs Faster
              </span>
              <br />
              with AI
            </h1>
            
            <p className="text-lg text-foreground/70 max-w-lg leading-relaxed">
              Leverage artificial intelligence to design novel drug candidates, predict molecular properties, and accelerate your drug discovery pipeline. From target selection to compound optimization.
            </p>

            <div className="flex gap-4 pt-6">
              <Link href="/auth/sign-up">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  Start Discovering
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/auth/login">
                <Button size="lg" variant="outline">
                  Sign In
                </Button>
              </Link>
            </div>

            <div className="flex gap-8 pt-8 text-sm">
              <div className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" />
                <span className="text-foreground/70">AI-Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5 text-accent" />
                <span className="text-foreground/70">Real-time Predictions</span>
              </div>
            </div>
          </div>

          {/* Visual Element */}
          <div className="relative h-[500px] hidden lg:flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl blur-3xl"></div>
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              <div className="w-80 h-80 bg-gradient-to-br from-primary/30 to-accent/20 rounded-full blur-2xl absolute"></div>
              <div className="relative z-20 flex items-center justify-center">
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(9)].map((_, i) => (
                    <div
                      key={i}
                      className="w-16 h-16 bg-gradient-to-br from-primary/50 to-accent/50 rounded-lg backdrop-blur-sm border border-white/20 flex items-center justify-center hover:from-primary/70 hover:to-accent/70 transition-all"
                      style={{
                        animationDelay: `${i * 0.1}s`,
                        animation: 'float 4s ease-in-out infinite'
                      }}
                    >
                      <Beaker className="w-6 h-6 text-white/80" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {[
            { icon: Beaker, label: 'Molecule Builder', desc: 'Design and visualize molecules' },
            { icon: Brain, label: 'AI Generation', desc: 'Generate novel drug candidates' },
            { icon: BarChart3, label: 'Property Prediction', desc: 'Predict ADME, toxicity, binding' },
            { icon: Target, label: 'Target Selection', desc: 'Choose disease & biological targets' }
          ].map((feature, idx) => (
            <div key={idx} className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-primary/5 transition-all">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all">
                <feature.icon className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{feature.label}</h3>
              <p className="text-sm text-foreground/60">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to revolutionize drug discovery?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Join researchers and biotech companies using DrugLab AI to accelerate drug development and reduce time-to-market.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              Start Your Free Trial
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-10px) rotate(5deg); }
        }
      `}</style>
    </div>
  )
}
