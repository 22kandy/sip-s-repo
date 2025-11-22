'use client'

import { ProtectedRoute } from '@/components/ProtectedRoute'
import { UnicornManager } from '@/components/UnicornManager'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'

export default function HomePage() {
  const { user, signOut } = useAuth()

  return (
    <ProtectedRoute>
      <div className="relative min-h-screen w-screen overflow-hidden">
        {/* Rainbow gradient background on gray base */}
        <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
          <div className="absolute inset-0 bg-gradient-to-r from-red-500/20 via-orange-500/20 via-yellow-500/20 via-green-500/20 via-blue-500/20 via-indigo-500/20 to-purple-500/20 animate-pulse"></div>
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, rgba(255,0,150,0.1) 0%, rgba(0,204,255,0.1) 25%, rgba(0,255,127,0.1) 50%, rgba(255,215,0,0.1) 75%, rgba(255,0,150,0.1) 100%)',
            backgroundSize: '400% 400%',
            animation: 'gradient 15s ease infinite'
          }}></div>
        </div>

        {/* Navigation Bar */}
        <nav className="fixed top-0 left-0 right-0 z-20 bg-gray-900/80 backdrop-blur-sm border-b border-gray-700">
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              🦄 Unicorn Vibecoding
            </h1>
            <div className="flex items-center gap-4">
              <Link 
                href="/profile" 
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition"
              >
                Profile
              </Link>
              <button
                onClick={signOut}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-md transition"
              >
                Logout
              </button>
            </div>
          </div>
        </nav>

        {/* Unicorn Canvas */}
        <UnicornManager />
      </div>
    </ProtectedRoute>
  )
}

