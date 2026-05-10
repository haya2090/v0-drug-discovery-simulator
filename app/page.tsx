'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowRight, Beaker, Brain, Zap, Target, BarChart3, Sparkles, Flame, Check, Microscope, Pill } from 'lucide-react'
import { motion } from 'framer-motion'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { 
  PageTransition, 
  StaggerContainer, 
  StaggerItem, 
  FloatingElement, 
  SlideInFromLeft, 
  SlideInFromRight 
} from '@/components/AnimatedComponents'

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
        <motion.div
          className="text-center"
          animate={{ scale: [1, 1.05, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}>
              <Sparkles className="w-6 h-6 text-primary" />
            </motion.div>
          </div>
          <p className="text-foreground/60">Loading...</p>
        </motion.div>
      </div>
    )
  }

  return (
    <PageTransition>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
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
          transition={{ duration: 0.6 }}
          className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
            <motion.div
              className="flex items-center gap-2 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              onClick={() => router.push('/')}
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
            <div className="flex items-center gap-3">
              <Link href="/auth/login">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button variant="ghost">Sign In</Button>
                </motion.div>
              </Link>
              <Link href="/auth/sign-up">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                    Get Started
                  </Button>
                </motion.div>
              </Link>
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <SlideInFromLeft>
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 w-fit"
                >
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}>
                    <Sparkles className="w-4 h-4 text-primary" />
                  </motion.div>
                  <span className="text-sm font-medium text-primary">AI-Powered Drug Discovery</span>
                </motion.div>
                
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-5xl lg:text-6xl font-bold leading-tight text-balance"
                >
                  <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                    Discover Drugs Faster
                  </span>
                  <br />
                  <span className="text-foreground">with AI</span>
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-foreground/70 max-w-lg leading-relaxed"
                >
                  Leverage artificial intelligence to design novel drug candidates, predict molecular properties, and accelerate your drug discovery pipeline. From target selection to compound optimization.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex gap-4 pt-6"
                >
                  <Link href="/auth/sign-up">
                    <motion.div whileHover={{ scale: 1.08, boxShadow: '0 0 20px rgba(124, 58, 237, 0.5)' }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold">
                        Start Discovering
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </motion.div>
                  </Link>
                  <Link href="/auth/login">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button size="lg" variant="outline">
                        Sign In
                      </Button>
                    </motion.div>
                  </Link>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="flex flex-wrap gap-8 pt-8 text-sm"
                >
                  <div className="flex items-center gap-2">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity }}>
                      <Brain className="w-5 h-5 text-primary" />
                    </motion.div>
                    <span className="text-foreground/70">AI-Powered</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: 0.3 }}>
                      <Zap className="w-5 h-5 text-accent" />
                    </motion.div>
                    <span className="text-foreground/70">Real-time Predictions</span>
                  </div>
                </motion.div>
              </div>
            </SlideInFromLeft>

            {/* Visual Element */}
            <SlideInFromRight>
              <div className="relative h-[500px] hidden lg:flex items-center justify-center">
                <motion.div
                  animate={{
                    boxShadow: ['0 0 60px rgba(124, 58, 237, 0.3)', '0 0 80px rgba(6, 182, 212, 0.3)', '0 0 60px rgba(124, 58, 237, 0.3)'],
                  }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute inset-0 bg-gradient-to-br from-primary/20 via-accent/10 to-transparent rounded-3xl"
                />
                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <motion.div
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="w-80 h-80 bg-gradient-to-br from-primary/30 to-accent/20 rounded-full blur-2xl"
                  />
                  <div className="absolute z-20 flex items-center justify-center">
                    <div className="grid grid-cols-3 gap-4">
                      {[...Array(9)].map((_, i) => (
                        <motion.div
                          key={i}
                          animate={{
                            y: [0, -15, 0],
                            scale: [1, 1.1, 1],
                          }}
                          transition={{
                            duration: 3,
                            delay: i * 0.1,
                            repeat: Infinity,
                            ease: 'easeInOut',
                          }}
                          className="w-16 h-16 bg-gradient-to-br from-primary/60 to-accent/60 rounded-lg backdrop-blur-sm border border-white/20 flex items-center justify-center hover:from-primary/80 hover:to-accent/80 transition-all cursor-pointer"
                        >
                          {[Beaker, Pill, Microscope][i % 3] && (
                            <motion.div whileHover={{ rotate: 10 }}>
                              {i % 3 === 0 && <Beaker className="w-6 h-6 text-white/80" />}
                              {i % 3 === 1 && <Pill className="w-6 h-6 text-white/80" />}
                              {i % 3 === 2 && <Microscope className="w-6 h-6 text-white/80" />}
                            </motion.div>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SlideInFromRight>
          </div>

          {/* Features Grid */}
          <StaggerContainer>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
              {[
                { icon: Beaker, label: 'Molecule Builder', desc: 'Design and visualize molecules' },
                { icon: Brain, label: 'AI Generation', desc: 'Generate novel drug candidates' },
                { icon: BarChart3, label: 'Property Prediction', desc: 'Predict ADME, toxicity, binding' },
                { icon: Target, label: 'Target Selection', desc: 'Choose disease & biological targets' }
              ].map((feature, idx) => (
                <StaggerItem key={idx}>
                  <motion.div
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:bg-primary/5 transition-all cursor-pointer relative overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-primary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity"
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <div className="relative z-10">
                      <motion.div
                        whileHover={{ rotate: 10 }}
                        className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-4 group-hover:from-primary/30 group-hover:to-accent/30 transition-all"
                      >
                        <feature.icon className="w-5 h-5 text-primary" />
                      </motion.div>
                      <h3 className="font-semibold text-foreground mb-2">{feature.label}</h3>
                      <p className="text-sm text-foreground/60">{feature.desc}</p>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </div>
          </StaggerContainer>

          {/* How It Works */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-3xl font-bold text-foreground mb-12 text-center">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { num: 1, title: 'Define Your Target', desc: 'Specify the disease and biological target' },
                { num: 2, title: 'AI Generation', desc: 'Our AI generates novel drug candidates' },
                { num: 3, title: 'Analyze Results', desc: 'Review and visualize molecules in 3D' }
              ].map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.2 }}
                  className="text-center relative"
                >
                  {idx < 2 && (
                    <motion.div
                      animate={{ scaleX: [0, 1] }}
                      transition={{ duration: 0.8, delay: idx * 0.2 + 0.2 }}
                      className="absolute left-1/2 top-8 w-full h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent origin-left hidden md:block"
                      style={{ marginLeft: '0' }}
                    />
                  )}
                  <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="bg-gradient-to-br from-primary to-accent w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4 text-white relative z-10"
                  >
                    {step.num}
                  </motion.div>
                  <h4 className="text-lg font-bold text-foreground mb-3">{step.title}</h4>
                  <p className="text-foreground/70">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 border border-primary/20 p-12 text-center relative overflow-hidden"
          >
            <motion.div
              animate={{
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-primary/5 via-accent/5 to-transparent"
            />
            <div className="relative z-10">
              <h2 className="text-3xl font-bold mb-4 text-foreground">Ready to revolutionize drug discovery?</h2>
              <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
                Join researchers and biotech companies using DrugLab AI to accelerate drug development and reduce time-to-market.
              </p>
              <Link href="/auth/sign-up">
                <motion.div whileHover={{ scale: 1.08, boxShadow: '0 0 30px rgba(124, 58, 237, 0.5)' }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90 text-white font-semibold">
                    Start Your Free Trial
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
