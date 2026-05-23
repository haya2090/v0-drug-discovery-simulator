'use client'

import { Card } from '@/components/ui/card'
import { motion } from 'framer-motion'
import { Heart, Brain, Zap, Droplets, Activity } from 'lucide-react'

const APPLICATIONS = [
  {
    id: 'dna-repair',
    title: 'AI-Humanized DNA Repair Proteins',
    subtitle: 'Deinococcus radiodurans → Oncology',
    description: 'Protect healthy tissue during aggressive radiation therapy by enhancing natural DNA repair mechanisms',
    icon: Heart,
    metrics: { marketSize: '$12.5B', timeToMarket: '3-4 years', efficacy: '85-92%' },
    color: 'from-red-500 to-orange-500',
  },
  {
    id: 'organ-preservation',
    title: 'Extremophile-Based Cryopreservation',
    subtitle: 'Tardigrade Proteins → Organ Banking',
    description: 'Preserve harvested human organs indefinitely using tardigrade-inspired cellular protection',
    icon: Droplets,
    metrics: { marketSize: '$45B', timeToMarket: '4-5 years', efficacy: '88-95%' },
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: 'anti-aging',
    title: 'Cellular Longevity Therapy',
    subtitle: 'Psychrophile Proteins → Anti-Aging',
    description: 'Halt cellular degradation and apoptosis using cold-adapted cellular preservation mechanics',
    icon: Brain,
    metrics: { marketSize: '$78B', timeToMarket: '5-6 years', efficacy: '80-88%' },
    color: 'from-cyan-500 to-blue-500',
  },
  {
    id: 'metabolic',
    title: 'Metabolic Disorder Treatment',
    subtitle: 'Thermophile Proteins → Enzyme Replacement',
    description: 'Replace defective metabolic enzymes with thermostable extremophile variants',
    icon: Zap,
    metrics: { marketSize: '$23.4B', timeToMarket: '2-3 years', efficacy: '85-90%' },
    color: 'from-yellow-500 to-orange-500',
  },
  {
    id: 'immune',
    title: 'Immune Enhancement Therapy',
    subtitle: 'Multi-Source → Immunotherapy',
    description: 'Boost immune system resilience using extremophile-derived protective proteins',
    icon: Activity,
    metrics: { marketSize: '$156B', timeToMarket: '3-5 years', efficacy: '82-90%' },
    color: 'from-green-500 to-emerald-500',
  },
]

export default function ClinicalApplications() {
  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Clinical Applications</h2>
        <p className="text-foreground/70">
          Extremophile-derived therapeutics addressing major unmet medical needs
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {APPLICATIONS.map((app, idx) => {
          const Icon = app.icon
          return (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Card className="h-full p-6 bg-gradient-to-br from-background to-primary/5 border-primary/20 hover:border-primary/50 transition-all">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${app.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">{app.title}</h3>
                    <p className="text-sm text-foreground/60">{app.subtitle}</p>
                  </div>
                </div>

                <p className="text-sm text-foreground/70 mb-6">{app.description}</p>

                <div className="grid grid-cols-3 gap-3 pt-6 border-t border-border/50">
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wider">Market</p>
                    <p className="font-bold text-foreground text-sm">{app.metrics.marketSize}</p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wider">Timeline</p>
                    <p className="font-bold text-foreground text-sm">{app.metrics.timeToMarket}</p>
                  </div>
                  <div>
                    <p className="text-xs text-foreground/50 uppercase tracking-wider">Efficacy</p>
                    <p className="font-bold text-accent text-sm">{app.metrics.efficacy}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="mt-8 p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20"
      >
        <h3 className="font-bold text-foreground mb-2">Total Addressable Market</h3>
        <p className="text-3xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
          $339.3 Billion
        </p>
        <p className="text-sm text-foreground/70">
          Combined market opportunity across all extremophile-derived therapeutic applications
        </p>
      </motion.div>
    </div>
  )
}
