'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Eye, EyeOff, RotateCw, Maximize2, Download, Grid2x2 } from 'lucide-react'
import MoleculeVisualizer3D from './MoleculeVisualizer3D'

interface DiscoveredCompound {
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

interface MoleculeViewerProps {
  compound: DiscoveredCompound
}

type VisualizationMode = '2d' | '3d'
type DisplayStyle = 'ball-and-stick' | 'stick' | 'wireframe' | 'space-filling'

export default function MoleculeViewer({ compound }: MoleculeViewerProps) {
  const [mode, setMode] = useState<VisualizationMode>('3d')
  const [displayStyle, setDisplayStyle] = useState<DisplayStyle>('ball-and-stick')
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [rotateAuto, setRotateAuto] = useState(true)

  const propertyCards = [
    { icon: '⚗️', label: 'Binding Affinity', value: compound.binding_affinity.toFixed(2), unit: 'nM', color: 'from-blue-500/20 to-blue-600/20' },
    { icon: '💧', label: 'Solubility', value: compound.solubility.toFixed(2), unit: 'mg/mL', color: 'from-cyan-500/20 to-cyan-600/20' },
    { icon: '🔀', label: 'LogP', value: compound.logp.toFixed(2), unit: 'Lipophilicity', color: 'from-purple-500/20 to-purple-600/20' },
    { icon: '⚛️', label: 'Molecular Weight', value: compound.molecular_weight.toFixed(1), unit: 'g/mol', color: 'from-orange-500/20 to-orange-600/20' },
    { icon: '🤝', label: 'H-Bond Donors', value: compound.hbd.toString(), unit: 'Count', color: 'from-indigo-500/20 to-indigo-600/20' },
    { icon: '🎯', label: 'H-Bond Acceptors', value: compound.hba.toString(), unit: 'Count', color: 'from-pink-500/20 to-pink-600/20' },
    { icon: '🔄', label: 'Rotatable Bonds', value: compound.rotatable_bonds.toString(), unit: 'Count', color: 'from-yellow-500/20 to-yellow-600/20' },
    { icon: '💊', label: 'ADME Score', value: compound.adme_score.toFixed(2), unit: '/10', color: 'from-green-500/20 to-green-600/20' },
    { icon: '⚠️', label: 'Toxicity Score', value: compound.toxicity_score.toFixed(2), unit: 'Lower is better', color: 'from-red-500/20 to-red-600/20' },
    { icon: '✨', label: 'Drug-likeness', value: compound.drug_likeness.toFixed(1), unit: '%', color: 'from-lime-500/20 to-lime-600/20' },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full space-y-6"
    >
      {/* Header with Controls */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
          <div>
            <h3 className="text-2xl font-bold text-foreground">{compound.name}</h3>
            <p className="text-sm text-foreground/60 mt-1">Molecular Visualization & Analysis</p>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {/* Mode Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={mode === '3d' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMode('3d')}
                className={mode === '3d' ? 'bg-gradient-to-r from-primary to-accent' : ''}
              >
                <Maximize2 className="w-4 h-4 mr-2" />
                3D View
              </Button>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={mode === '2d' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setMode('2d')}
                className={mode === '2d' ? 'bg-gradient-to-r from-primary to-accent' : ''}
              >
                <Grid2x2 className="w-4 h-4 mr-2" />
                2D View
              </Button>
            </motion.div>

            {/* Auto-rotate Toggle */}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                variant={rotateAuto ? 'default' : 'outline'}
                size="sm"
                onClick={() => setRotateAuto(!rotateAuto)}
                className={rotateAuto ? 'bg-gradient-to-r from-primary to-accent' : ''}
              >
                <RotateCw className="w-4 h-4 mr-2" />
                Auto Rotate
              </Button>
            </motion.div>
          </div>
        </div>

        {/* Display Style Options (3D only) */}
        {mode === '3d' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2"
          >
            <span className="text-sm font-medium text-foreground/70 self-center">Display Style:</span>
            {(['ball-and-stick', 'stick', 'wireframe', 'space-filling'] as DisplayStyle[]).map((style) => (
              <motion.button
                key={style}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setDisplayStyle(style)}
                className={`px-3 py-1 rounded text-sm font-medium transition-all ${
                  displayStyle === style
                    ? 'bg-primary text-white'
                    : 'bg-muted text-foreground hover:bg-muted/80'
                }`}
              >
                {style.charAt(0).toUpperCase() + style.slice(1).replace('-', ' ')}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>

      {/* Visualization Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative rounded-lg overflow-hidden border border-border bg-card h-96 flex items-center justify-center"
      >
        {/* Animated background gradient */}
        <motion.div
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 bg-[length:200%_200%]"
        />

        {/* Main visualization */}
        <div className="relative w-full h-full">
          {mode === '3d' ? (
            <MoleculeVisualizer3D
              smiles={compound.smiles}
              autoRotate={rotateAuto}
              displayStyle={displayStyle}
            />
          ) : (
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-full h-full flex flex-col items-center justify-center text-center p-6"
            >
              <div className="text-6xl mb-4">🧬</div>
              <p className="text-foreground font-medium mb-2">2D Structure</p>
              <p className="text-xs text-foreground/60 max-w-md break-all font-mono">
                SMILES: {compound.smiles}
              </p>
              <p className="text-xs text-foreground/40 mt-4">
                (3D visualization recommended for better structure analysis)
              </p>
            </motion.div>
          )}
        </div>

        {/* Control Overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-4 left-4 right-4 flex gap-2 justify-center pointer-events-auto"
        >
          <Button size="sm" variant="secondary" className="gap-2">
            <Download className="w-4 h-4" />
            Export
          </Button>
        </motion.div>
      </motion.div>

      {/* SMILES Display */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="p-4 bg-muted rounded-lg border border-border"
      >
        <p className="text-xs font-medium text-foreground/70 mb-2">SMILES Notation</p>
        <p className="text-xs text-foreground font-mono break-all">{compound.smiles}</p>
      </motion.div>

      {/* Properties Grid with Animations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3"
      >
        {propertyCards.map((prop, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + idx * 0.05 }}
            whileHover={{ y: -5, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
            className={`p-3 rounded-lg bg-gradient-to-br ${prop.color} border border-border/50 hover:border-primary/30 transition-all cursor-pointer group`}
          >
            <div className="text-lg mb-1 group-hover:scale-110 transition-transform">{prop.icon}</div>
            <p className="text-xs font-medium text-foreground/70 line-clamp-1">{prop.label}</p>
            <motion.p
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity, delay: idx * 0.1 }}
              className="text-lg font-bold text-foreground mt-1"
            >
              {prop.value}
            </motion.p>
            <p className="text-xs text-foreground/50">{prop.unit}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Drug-Likeness Score Card */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="p-6 rounded-lg border border-primary/30 bg-gradient-to-r from-primary/10 to-accent/10"
      >
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-foreground/70 mb-2">Overall Drug-Likeness Score</p>
            <motion.p
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"
            >
              {compound.drug_likeness.toFixed(1)}%
            </motion.p>
          </div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
            className="w-20 h-20 rounded-full bg-gradient-to-r from-primary/20 to-accent/20 flex items-center justify-center"
          >
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl"
            >
              ✨
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  )
}
