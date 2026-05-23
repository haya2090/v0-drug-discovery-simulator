'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion, AnimatePresence } from 'framer-motion'
import { AlertTriangle, Zap, Shield, Droplet } from 'lucide-react'

const EXTREMOPHILES = [
  {
    id: 'deinococcus',
    name: 'Deinococcus radiodurans',
    environment: 'Extreme Radiation',
    icon: '☢️',
    color: 'from-orange-500 to-red-500',
    proteinTargets: ['RecA', 'PprA', 'RPA'],
    therapeuticApplication: 'DNA Repair Enhancement for Cancer Therapy',
    efficacy: 92,
  },
  {
    id: 'tardigrade',
    name: 'Tardigrades',
    environment: 'Extreme Desiccation',
    icon: '🔬',
    color: 'from-blue-500 to-cyan-500',
    proteinTargets: ['LEA Proteins', 'Trehalose Synthase'],
    therapeuticApplication: 'Organ Cryopreservation',
    efficacy: 88,
  },
  {
    id: 'thermophile',
    name: 'Thermophilic Bacteria',
    environment: 'Extreme Heat (>80°C)',
    icon: '🔥',
    color: 'from-yellow-500 to-orange-500',
    proteinTargets: ['Heat Shock Proteins', 'Chaperonins'],
    therapeuticApplication: 'Metabolic Disorders',
    efficacy: 85,
  },
  {
    id: 'halophile',
    name: 'Halophilic Archaea',
    environment: 'Extreme Salinity',
    icon: '🧂',
    color: 'from-indigo-500 to-purple-500',
    proteinTargets: ['Osmolytes', 'Salt Bridge Proteins'],
    therapeuticApplication: 'Kidney Disease Treatment',
    efficacy: 82,
  },
]

export default function ExtremophileDatabase() {
  const [selectedExtremophile, setSelectedExtremophile] = useState(null)

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Extremophile Protein Library</h2>
        <p className="text-foreground/70 mb-6">
          Select an extremophile organism to reverse-engineer its survival mechanisms
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          {EXTREMOPHILES.map((extremophile, idx) => (
            <motion.div
              key={extremophile.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <Button
                onClick={() => setSelectedExtremophile(extremophile)}
                className={`w-full h-auto p-4 flex flex-col items-center justify-center rounded-lg border-2 transition-all ${
                  selectedExtremophile?.id === extremophile.id
                    ? 'border-primary bg-primary/10'
                    : 'border-border hover:border-primary/50'
                }`}
                variant="outline"
              >
                <span className="text-4xl mb-2">{extremophile.icon}</span>
                <span className="text-xs font-bold text-center line-clamp-2">
                  {extremophile.name}
                </span>
              </Button>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedExtremophile && (
          <motion.div
            key={selectedExtremophile.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="p-8 bg-gradient-to-br from-background to-primary/5 border-primary/20">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-5xl">{selectedExtremophile.icon}</span>
                    <div>
                      <h3 className="text-2xl font-bold text-foreground">
                        {selectedExtremophile.name}
                      </h3>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-orange-500 mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Environment</p>
                        <p className="text-sm text-foreground/70">{selectedExtremophile.environment}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Zap className="w-5 h-5 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">Therapeutic Application</p>
                        <p className="text-sm text-foreground/70">
                          {selectedExtremophile.therapeuticApplication}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <p className="font-semibold text-foreground mb-3">Key Target Proteins</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedExtremophile.proteinTargets.map((protein) => (
                        <span
                          key={protein}
                          className="px-3 py-1 rounded-full bg-primary/20 text-primary text-sm font-medium"
                        >
                          {protein}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button className="w-full bg-gradient-to-r from-primary to-accent hover:opacity-90">
                    <Zap className="w-4 h-4 mr-2" />
                    Use as Discovery Source
                  </Button>
                </div>

                <div className="flex flex-col justify-center">
                  <div className="bg-gradient-to-br from-background to-muted p-8 rounded-lg">
                    <p className="text-sm text-foreground/60 mb-4">Predicted Efficacy Score</p>
                    <div className="mb-6">
                      <div className="flex items-end justify-between mb-2">
                        <span className="text-4xl font-bold text-primary">
                          {selectedExtremophile.efficacy}%
                        </span>
                      </div>
                      <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-primary to-accent h-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedExtremophile.efficacy}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
