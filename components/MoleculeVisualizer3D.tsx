'use client'

import { Suspense, useRef, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { OrbitControls, Sphere, Line } from '@react-three/drei'
import { motion } from 'framer-motion'
import * as THREE from 'three'

interface Atom {
  x: number
  y: number
  z: number
  element: string
}

type DisplayStyle = 'ball-and-stick' | 'stick' | 'wireframe' | 'space-filling'

function MoleculeScene({
  atoms,
  displayStyle,
  autoRotate,
}: {
  atoms: Atom[]
  displayStyle: DisplayStyle
  autoRotate: boolean
}) {
  const colors: { [key: string]: string } = {
    C: '#909090',
    H: '#FFFFFF',
    N: '#3050F8',
    O: '#FF0D0D',
    S: '#FFFF30',
    P: '#FF8000',
    Cl: '#1FF01F',
    Br: '#A62929',
    F: '#90E050',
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

  const groupRef = useRef<THREE.Group>(null)

  useFrame(() => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += 0.005
    }
  })

  if (atoms.length === 0) {
    return (
      <mesh>
        <boxGeometry args={[2, 2, 2]} />
        <meshBasicMaterial color="#cccccc" wireframe />
      </mesh>
    )
  }

  return (
    <group ref={groupRef}>
      {/* Bonds/Sticks */}
      {displayStyle !== 'ball-and-stick' &&
        atoms.map((atom1, i) =>
          atoms.map((atom2, j) => {
            if (i >= j) return null
            const distance = Math.sqrt(
              Math.pow(atom1.x - atom2.x, 2) +
                Math.pow(atom1.y - atom2.y, 2) +
                Math.pow(atom1.z - atom2.z, 2)
            )
            // Only draw bonds between nearby atoms
            if (distance < 2) {
              return (
                <Line
                  key={`bond-${i}-${j}`}
                  points={[[atom1.x, atom1.y, atom1.z], [atom2.x, atom2.y, atom2.z]]}
                  color="#666666"
                  lineWidth={displayStyle === 'stick' ? 3 : 1}
                  dashed={displayStyle === 'wireframe'}
                />
              )
            }
            return null
          })
        )}

      {/* Atoms */}
      {atoms.map((atom, idx) => {
        const color = colors[atom.element] || '#cccccc'
        let size = (atomSizes[atom.element] || 1.5) * 0.3

        if (displayStyle === 'space-filling') {
          size *= 1.5
        } else if (displayStyle === 'wireframe') {
          size *= 0.2
        } else if (displayStyle === 'stick') {
          size *= 0.15
        }

        return (
          <mesh key={idx} position={[atom.x, atom.y, atom.z]}>
            <sphereGeometry args={[size, 32, 32]} />
            <meshPhongMaterial
              color={color}
              emissive={color}
              emissiveIntensity={displayStyle === 'wireframe' ? 0.3 : 0}
              wireframe={displayStyle === 'wireframe'}
              transparent={displayStyle === 'space-filling'}
              opacity={displayStyle === 'space-filling' ? 0.85 : 1}
            />
          </mesh>
        )
      })}

      {/* Bonds (for ball-and-stick and space-filling) */}
      {(displayStyle === 'ball-and-stick' || displayStyle === 'space-filling') &&
        atoms.map((atom1, i) =>
          atoms.map((atom2, j) => {
            if (i >= j) return null
            const distance = Math.sqrt(
              Math.pow(atom1.x - atom2.x, 2) +
                Math.pow(atom1.y - atom2.y, 2) +
                Math.pow(atom1.z - atom2.z, 2)
            )
            if (distance < 2) {
              return (
                <Line
                  key={`bond-${i}-${j}`}
                  points={[[atom1.x, atom1.y, atom1.z], [atom2.x, atom2.y, atom2.z]]}
                  color="#888888"
                  lineWidth={2}
                />
              )
            }
            return null
          })
        )}
    </group>
  )
}

function parseSMILES(smiles: string): Atom[] {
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

  // Extract element characters
  const elementRegex = /Cl|Br|[A-Z][a-z]?|[cnops]/g
  const matches = smiles.match(elementRegex) || []

  for (const match of matches) {
    const element = match.toUpperCase()
    if (elements[element]) {
      // Generate more structured 3D coordinates
      const theta = Math.random() * Math.PI * 2
      const phi = Math.random() * Math.PI
      const r = 2 + Math.random() * 3
      atoms.push({
        element: element,
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
      })
    }
  }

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
  autoRotate?: boolean
  displayStyle?: DisplayStyle
}

function MoleculeVisualizerCanvas({
  atoms,
  displayStyle,
  autoRotate,
}: {
  atoms: Atom[]
  displayStyle: DisplayStyle
  autoRotate: boolean
}) {
  return (
    <Canvas
      camera={{ position: [5, 5, 5], fov: 75 }}
      className="w-full h-full"
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <MoleculeScene atoms={atoms} displayStyle={displayStyle} autoRotate={autoRotate} />

      <OrbitControls
        autoRotate={autoRotate}
        autoRotateSpeed={4}
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        dampingFactor={0.05}
        rotateSpeed={0.5}
      />
    </Canvas>
  )
}

export default function MoleculeVisualizer3D({
  smiles,
  autoRotate = true,
  displayStyle = 'ball-and-stick',
}: MoleculeVisualizer3DProps) {
  const [atoms, setAtoms] = useState<Atom[]>([])
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      const parsedAtoms = parseSMILES(smiles)
      setAtoms(parsedAtoms)
      setIsLoaded(true)
    }, 100)

    return () => clearTimeout(timer)
  }, [smiles])

  if (!isLoaded || atoms.length === 0) {
    return (
      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="w-full h-full flex items-center justify-center text-foreground/60"
      >
        <div className="text-center">
          <div className="text-3xl mb-2">⚛️</div>
          <p className="text-sm">Loading 3D molecule...</p>
        </div>
      </motion.div>
    )
  }

  return (
    <Suspense
      fallback={
        <div className="w-full h-full flex items-center justify-center text-foreground/60">
          Loading visualization...
        </div>
      }
    >
      <MoleculeVisualizerCanvas
        atoms={atoms}
        displayStyle={displayStyle}
        autoRotate={autoRotate}
      />
    </Suspense>
  )
}
