'use client'

import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mesh } from 'three'
import { UnicornFeatures } from '@/types/unicorn'
import * as THREE from 'three'

interface UnicornProps {
  features: UnicornFeatures
  position: [number, number, number]
  velocity: { x: number; y: number; z: number }
}

const BOUNDS = {
  x: 10,
  y: 5,
  z: 10,
}

const BOUNCE_DAMPING = 0.8

export function Unicorn({ features, position: initialPosition, velocity: initialVelocity }: UnicornProps) {
  const groupRef = useRef<THREE.Group>(null)
  const velocityRef = useRef(initialVelocity)

  useFrame(() => {
    if (!groupRef.current) return

    const currentPosition = groupRef.current.position

    // Update velocity based on current velocity
    velocityRef.current.x += 0.0005 * (Math.random() - 0.5)
    velocityRef.current.y += 0.0005 * (Math.random() - 0.5)
    velocityRef.current.z += 0.0005 * (Math.random() - 0.5)

    // Apply velocity to position
    currentPosition.x += velocityRef.current.x
    currentPosition.y += velocityRef.current.y
    currentPosition.z += velocityRef.current.z

    // Bounce off boundaries
    if (Math.abs(currentPosition.x) > BOUNDS.x) {
      velocityRef.current.x *= -BOUNCE_DAMPING
      currentPosition.x = Math.sign(currentPosition.x) * BOUNDS.x
    }
    if (Math.abs(currentPosition.y) > BOUNDS.y) {
      velocityRef.current.y *= -BOUNCE_DAMPING
      currentPosition.y = Math.sign(currentPosition.y) * BOUNDS.y
    }
    if (Math.abs(currentPosition.z) > BOUNDS.z) {
      velocityRef.current.z *= -BOUNCE_DAMPING
      currentPosition.z = Math.sign(currentPosition.z) * BOUNDS.z
    }

    // Gentle rotation
    groupRef.current.rotation.y += 0.01
  })

  const { bodyColor, maneColor, tailColor, hornColor, accessory, size } = features

  return (
    <group ref={groupRef} position={initialPosition} scale={size}>
      {/* Body - Main sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 16, 16]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>

      {/* Head */}
      <mesh position={[0.6, 0.3, 0]}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>

      {/* Horn */}
      <mesh position={[0.6, 0.8, 0]} rotation={[0, 0, -0.3]}>
        <coneGeometry args={[0.15, 0.6, 8]} />
        <meshStandardMaterial color={hornColor} emissive={hornColor} emissiveIntensity={0.5} />
      </mesh>

      {/* Mane */}
      <mesh position={[0.3, 0.6, 0]}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color={maneColor} />
      </mesh>

      {/* Tail */}
      <mesh position={[-0.8, -0.2, 0]} rotation={[0, 0, 0.5]}>
        <cylinderGeometry args={[0.15, 0.3, 0.8, 8]} />
        <meshStandardMaterial color={tailColor} />
      </mesh>

      {/* Legs */}
      <mesh position={[-0.3, -0.8, 0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      <mesh position={[-0.3, -0.8, -0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      <mesh position={[0.3, -0.8, 0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>
      <mesh position={[0.3, -0.8, -0.3]}>
        <cylinderGeometry args={[0.12, 0.12, 0.6, 8]} />
        <meshStandardMaterial color={bodyColor} />
      </mesh>

      {/* Accessories */}
      {accessory === 'star-crown' && (
        <mesh position={[0.6, 0.9, 0]}>
          <coneGeometry args={[0.1, 0.2, 5]} />
          <meshStandardMaterial color="#FFD700" emissive="#FFD700" emissiveIntensity={0.8} />
        </mesh>
      )}
      {accessory === 'rainbow-hat' && (
        <mesh position={[0.6, 0.95, 0]} rotation={[0, 0, 0.2]}>
          <coneGeometry args={[0.2, 0.3, 16]} />
          <meshStandardMaterial color="#FF6B6B" />
        </mesh>
      )}
      {accessory === 'sparkle-glasses' && (
        <>
          <mesh position={[0.7, 0.4, 0.2]}>
            <ringGeometry args={[0.08, 0.12, 16]} />
            <meshStandardMaterial color="#00FFFF" />
          </mesh>
          <mesh position={[0.7, 0.4, -0.2]}>
            <ringGeometry args={[0.08, 0.12, 16]} />
            <meshStandardMaterial color="#00FFFF" />
          </mesh>
        </>
      )}
      {accessory === 'flower-crown' && (
        <mesh position={[0.6, 0.85, 0]}>
          <torusGeometry args={[0.25, 0.05, 8, 16]} />
          <meshStandardMaterial color="#FF69B4" />
        </mesh>
      )}

      {/* Sparkles/particles effect */}
      <mesh position={[0.6, 1, 0]}>
        <sphereGeometry args={[0.05, 8, 8]} />
        <meshStandardMaterial color="#FFFFFF" emissive="#FFFFFF" emissiveIntensity={1} />
      </mesh>
    </group>
  )
}

