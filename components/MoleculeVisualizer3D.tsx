'use client'

import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Sphere } from '@react-three/drei'
import { useEffect, useState } from 'react'

interface Atom {
  x: number
  y: number
  z: number
  element: string
}

function MoleculeScene({ atoms }: { atoms: Atom[] }) {
  const colors: { [key: string]: string } = {
    C: '#909090', // Carbon - gray
    H: '#FFFFFF', // Hydrogen - white
    N: '#3050F8', // Nitrogen - blue
    O: '#FF0D0D', // Oxygen - red
    S: '#FFFF30', // Sulfur - yellow
    P: '#FF8000', // Phosphorus - orange
    Cl: '#1FF01F', // Chlorine - green
    Br: '#A62929', // Bromine - brown
    F: '#90E050', // Fluorine - light green
  }

  const atomSizes: { [key: string]: number } = {
    C: 1.7,
    H: 1.2,
    N: 1.55,
    O: 1.52,
    S: 1.8,
    P: 1.8,
    Cl: 1.75,
    Br: 1.85,
    F: 1.47,
  }

  if (atoms.length === 0) {
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#cccccc" wireframe />
      </mesh>
    )
  }

  return (
    <>
      {atoms.map((atom, idx) => {
        const color = colors[atom.element] || '#cccccc'
        const size = (atomSizes[atom.element] || 1.5) * 0.3
        return (
          <mesh key={idx} position={[atom.x, atom.y, atom.z]}>
            <sphereGeometry args={[size, 32, 32]} />
            <meshPhongMaterial color={color} />
          </mesh>
        )
      })}
    </>
  )
}

// Parse a simplified molecular structure from SMILES
function parseSMILES(smiles: string): Atom[] {
  // This is a simplified parser - generates a random 3D structure
  // In production, you'd use RDKit or a proper chemistry library
  const atoms: Atom[] = []
  const elements: { [key: string]: string } = {
    C: 'C',
    N: 'N',
    O: 'O',
    S: 'S',
    P: 'P',
    F: 'F',
    Cl: 'Cl',
    Br: 'Br',
  }

  let atomCount = 0
  for (let i = 0; i < smiles.length; i++) {
    const char = smiles[i]
    if (elements[char]) {
      // Generate random 3D coordinates in a sphere
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      const r = 2 + Math.random() * 3
      atoms.push({
        element: char,
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
      })
      atomCount++
    }
  }

  // If no atoms found, create a simple structure
  if (atoms.length === 0) {
    return [
      { element: 'C', x: 0, y: 0, z: 0 },
      { element: 'H', x: 1.5, y: 0, z: 0 },
      { element: 'H', x: -0.75, y: 1.3, z: 0 },
      { element: 'H', x: -0.75, y: -0.65, z: 1.12 },
      { element: 'H', x: -0.75, y: -0.65, z: -1.12 },
    ]
  }

  return atoms
}

interface MoleculeVisualizer3DProps {
  smiles: string
}

export default function MoleculeVisualizer3D({ smiles }: MoleculeVisualizer3DProps) {
  const [atoms, setAtoms] = useState<Atom[]>([])

  useEffect(() => {
    const parsedAtoms = parseSMILES(smiles)
    setAtoms(parsedAtoms)
  }, [smiles])

  return (
    <Suspense fallback={<div className="text-gray-500">Loading 3D view...</div>}>
      <Canvas camera={{ position: [5, 5, 5], fov: 75 }} className="w-full h-full">
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} intensity={0.8} />
        <pointLight position={[-10, -10, -10]} intensity={0.3} />
        
        <MoleculeScene atoms={atoms} />
        
        <OrbitControls
          autoRotate
          autoRotateSpeed={4}
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
        />
      </Canvas>
    </Suspense>
  )
}
