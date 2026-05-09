'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff } from 'lucide-react'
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

export default function MoleculeViewer({ compound }: MoleculeViewerProps) {
  const [show3D, setShow3D] = useState(false)

  return (
    <Card className="p-6">
      <div className="mb-4 flex justify-between items-center">
        <h3 className="text-lg font-bold text-gray-900">{compound.name}</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShow3D(!show3D)}
          className="gap-2"
        >
          {show3D ? (
            <>
              <EyeOff size={16} />
              2D View
            </>
          ) : (
            <>
              <Eye size={16} />
              3D View
            </>
          )}
        </Button>
      </div>

      {/* SMILES Display */}
      <div className="mb-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-xs text-gray-600 font-medium">SMILES Structure</p>
        <p className="text-xs text-gray-900 font-mono break-all mt-1">{compound.smiles}</p>
      </div>

      {/* Visualization */}
      <div className="mb-6 h-80 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden">
        {show3D ? (
          <MoleculeVisualizer3D smiles={compound.smiles} />
        ) : (
          <div className="text-center">
            <p className="text-gray-600">2D Structure Preview</p>
            <p className="text-xs text-gray-400 mt-2">
              Rendered from SMILES: {compound.smiles.substring(0, 50)}...
            </p>
          </div>
        )}
      </div>

      {/* Properties Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="p-3 bg-blue-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Binding Affinity</p>
          <p className="text-lg font-bold text-blue-600">{compound.binding_affinity.toFixed(2)}</p>
          <p className="text-xs text-gray-500">kcal/mol</p>
        </div>

        <div className="p-3 bg-green-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Solubility</p>
          <p className="text-lg font-bold text-green-600">{compound.solubility.toFixed(2)}</p>
          <p className="text-xs text-gray-500">log(mol/L)</p>
        </div>

        <div className="p-3 bg-purple-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">LogP (Lipophilicity)</p>
          <p className="text-lg font-bold text-purple-600">{compound.logp.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Partition coeff.</p>
        </div>

        <div className="p-3 bg-orange-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Molecular Weight</p>
          <p className="text-lg font-bold text-orange-600">{compound.molecular_weight.toFixed(1)}</p>
          <p className="text-xs text-gray-500">g/mol</p>
        </div>

        <div className="p-3 bg-indigo-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">H-Bond Donors</p>
          <p className="text-lg font-bold text-indigo-600">{compound.hbd}</p>
          <p className="text-xs text-gray-500">Count</p>
        </div>

        <div className="p-3 bg-cyan-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">H-Bond Acceptors</p>
          <p className="text-lg font-bold text-cyan-600">{compound.hba}</p>
          <p className="text-xs text-gray-500">Count</p>
        </div>

        <div className="p-3 bg-pink-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Rotatable Bonds</p>
          <p className="text-lg font-bold text-pink-600">{compound.rotatable_bonds}</p>
          <p className="text-xs text-gray-500">Count</p>
        </div>

        <div className="p-3 bg-red-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">ADME Score</p>
          <p className="text-lg font-bold text-red-600">{compound.adme_score.toFixed(2)}</p>
          <p className="text-xs text-gray-500">/10</p>
        </div>

        <div className="p-3 bg-yellow-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Toxicity Score</p>
          <p className="text-lg font-bold text-yellow-600">{compound.toxicity_score.toFixed(2)}</p>
          <p className="text-xs text-gray-500">Lower is better</p>
        </div>

        <div className="p-3 bg-lime-50 rounded-lg">
          <p className="text-xs text-gray-600 font-medium">Drug-Likeness</p>
          <p className="text-lg font-bold text-lime-600">{compound.drug_likeness.toFixed(2)}</p>
          <p className="text-xs text-gray-500">/10</p>
        </div>
      </div>
    </Card>
  )
}
