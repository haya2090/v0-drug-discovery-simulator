'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui/card'
import { ArrowRight, Check, Loader } from 'lucide-react'

const PIPELINE_STEPS = [
  {
    id: 'extraction',
    name: 'Protein Extraction',
    description: 'Extract target proteins from extremophile genome',
    duration: '2-4 weeks',
    status: 'complete',
    details: [
      'Sequence alignment with reference genomes',
      'Domain identification and structural analysis',
      'Function prediction via AlphaFold',
    ],
  },
  {
    id: 'humanization',
    name: 'Humanization',
    description: 'Use GANs to convert to human-compatible protein',
    duration: '4-6 weeks',
    status: 'complete',
    details: [
      'Codon optimization for human expression',
      'Immune epitope removal via computational design',
      'Stability and solubility enhancement',
    ],
  },
  {
    id: 'validation',
    name: 'Structural Validation',
    description: 'Validate humanized protein structure integrity',
    duration: '3-5 weeks',
    status: 'running',
    details: [
      'AlphaFold2 structure prediction',
      'Molecular dynamics simulations',
      'Binding affinity calculations',
    ],
  },
  {
    id: 'optimization',
    name: 'Optimization',
    description: 'Fine-tune binding affinity and safety',
    duration: '4-8 weeks',
    status: 'pending',
    details: [
      'QSAR-based activity prediction',
      'Off-target binding predictions',
      'Toxicity profile assessment',
    ],
  },
]

export default function HumanizationPipeline() {
  const [expandedStep, setExpandedStep] = useState(null)

  return (
    <div className="w-full">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-foreground mb-2">Humanization Pipeline</h2>
        <p className="text-foreground/70">AI-guided transformation of extremophile proteins</p>
      </div>

      <div className="space-y-4">
        {PIPELINE_STEPS.map((step, idx) => (
          <div key={step.id}>
            <Card
              className="p-6 cursor-pointer transition-all border-2 hover:border-primary/50"
              onClick={() => setExpandedStep(expandedStep === step.id ? null : step.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center bg-primary/20 text-primary">
                    {step.status === 'complete' ? <Check /> : <span>{idx + 1}</span>}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{step.name}</h3>
                    <p className="text-sm text-foreground/70">{step.description}</p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}
