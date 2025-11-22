'use client'

import { useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, PerspectiveCamera } from '@react-three/drei'
import { Unicorn } from './Unicorn'
import { Unicorn as UnicornType, UnicornFeatures } from '@/types/unicorn'
import { useAuth } from '@/contexts/AuthContext'
import { generateRandomUnicornFeatures } from '@/lib/unicorn-generator'

export function UnicornManager() {
  const [unicorns, setUnicorns] = useState<UnicornType[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    if (user) {
      loadUnicorns()
    }
  }, [user])

  async function loadUnicorns() {
    try {
      const response = await fetch('/api/unicorns')
      if (response.ok) {
        const { unicorns: loadedUnicorns } = await response.json()
        setUnicorns(loadedUnicorns || [])
      }
    } catch (error) {
      console.error('Error loading unicorns:', error)
    } finally {
      setLoading(false)
    }
  }

  async function createUnicorn() {
    if (!user) return

    const features = generateRandomUnicornFeatures()

    try {
      const response = await fetch('/api/unicorns', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ features }),
      })

      if (response.ok) {
        const { unicorn } = await response.json()
        setUnicorns((prev) => [unicorn, ...prev])
      } else {
        console.error('Failed to create unicorn')
      }
    } catch (error) {
      console.error('Error creating unicorn:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading unicorns...</div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 top-16 w-screen h-[calc(100vh-4rem)]">
      <Canvas className="w-full h-full">
        <PerspectiveCamera makeDefault position={[0, 2, 10]} fov={75} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} intensity={0.5} />
        <OrbitControls enableZoom={true} enablePan={true} enableRotate={true} />

        {unicorns.map((unicorn) => {
          const features = unicorn.features as UnicornFeatures
          const position = features.position || { x: 0, y: 0, z: 0 }
          const velocity = features.velocity || { x: 0.01, y: 0.01, z: 0.01 }

          return (
            <Unicorn
              key={unicorn.id}
              features={features}
              position={[position.x, position.y, position.z]}
              velocity={velocity}
            />
          )
        })}
      </Canvas>
      
      <CreateUnicornButton onCreateUnicorn={createUnicorn} disabled={!user} />
    </div>
  )
}

function CreateUnicornButton({ onCreateUnicorn, disabled }: { onCreateUnicorn: () => void; disabled?: boolean }) {
  const [isLoading, setIsLoading] = useState(false)

  async function handleClick() {
    setIsLoading(true)
    try {
      await onCreateUnicorn()
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading}
      className="fixed top-20 right-6 z-10 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 hover:from-pink-600 hover:via-purple-600 hover:to-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-full shadow-lg transform transition hover:scale-105 active:scale-95"
    >
      {isLoading ? (
        <span className="flex items-center">
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Creating...
        </span>
      ) : (
        '✨ Create Unicorn ✨'
      )}
    </button>
  )
}

