'use client'

import { useEffect, useState } from 'react'
import { ProtectedRoute } from '@/components/ProtectedRoute'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'
import { Unicorn } from '@/types/unicorn'

interface UserStats {
  id: string
  email: string
  unicorn_count: number
  created_at: string
}

export default function ProfilePage() {
  const { user, signOut } = useAuth()
  const [stats, setStats] = useState<UserStats | null>(null)
  const [recentUnicorns, setRecentUnicorns] = useState<Unicorn[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      loadProfileData()
    }
  }, [user])

  async function loadProfileData() {
    try {
      const [statsResponse, unicornsResponse] = await Promise.all([
        fetch('/api/users/stats'),
        fetch('/api/unicorns')
      ])

      if (statsResponse.ok) {
        const { user: userData } = await statsResponse.json()
        setStats(userData)
      }

      if (unicornsResponse.ok) {
        const { unicorns } = await unicornsResponse.json()
        setRecentUnicorns(unicorns?.slice(0, 10) || [])
      }
    } catch (error) {
      console.error('Error loading profile data:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <ProtectedRoute>
        <div className="min-h-screen flex items-center justify-center bg-gray-900">
          <div className="text-xl">Loading profile...</div>
        </div>
      </ProtectedRoute>
    )
  }

  const createdDate = stats?.created_at ? new Date(stats.created_at).toLocaleDateString() : 'N/A'

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
        {/* Navigation Bar */}
        <nav className="bg-gray-900/80 backdrop-blur-sm border-b border-gray-700">
          <div className="flex items-center justify-between px-6 py-4">
            <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
              🦄 Unicorn Vibecoding
            </Link>
            <div className="flex items-center gap-4">
              <Link 
                href="/" 
                className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-md transition"
              >
                Home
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

        <div className="container mx-auto px-6 py-12 max-w-6xl">
          <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
            Profile
          </h1>

          {/* Stats Card */}
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-xl p-8 mb-8 border border-gray-700">
            <h2 className="text-2xl font-semibold mb-6 text-white">Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gradient-to-br from-pink-500/20 to-purple-500/20 rounded-lg p-6 border border-pink-500/30">
                <div className="text-sm text-gray-400 mb-2">Total Unicorns</div>
                <div className="text-4xl font-bold text-white">{stats?.unicorn_count || 0}</div>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-lg p-6 border border-purple-500/30">
                <div className="text-sm text-gray-400 mb-2">Email</div>
                <div className="text-lg font-semibold text-white break-all">{stats?.email || 'N/A'}</div>
              </div>
              <div className="bg-gradient-to-br from-indigo-500/20 to-blue-500/20 rounded-lg p-6 border border-indigo-500/30">
                <div className="text-sm text-gray-400 mb-2">Member Since</div>
                <div className="text-lg font-semibold text-white">{createdDate}</div>
              </div>
            </div>
          </div>

          {/* Recent Unicorns */}
          <div className="bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-xl p-8 border border-gray-700">
            <h2 className="text-2xl font-semibold mb-6 text-white">Recent Unicorns</h2>
            {recentUnicorns.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-lg mb-2">No unicorns created yet!</p>
                <Link href="/" className="text-purple-400 hover:text-purple-300 underline">
                  Create your first unicorn
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {recentUnicorns.map((unicorn) => {
                  const features = unicorn.features as any
                  const createdDate = new Date(unicorn.created_at).toLocaleDateString()
                  
                  return (
                    <div
                      key={unicorn.id}
                      className="bg-gray-700/50 rounded-lg p-4 border border-gray-600 hover:border-purple-500 transition"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="w-12 h-12 rounded-full"
                          style={{ backgroundColor: features.bodyColor }}
                        />
                        <div className="flex-1">
                          <div className="text-sm text-gray-400">{createdDate}</div>
                        </div>
                      </div>
                      <div className="space-y-1 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">Mane:</span>
                          <div
                            className="w-6 h-6 rounded"
                            style={{ backgroundColor: features.maneColor }}
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-400">Tail:</span>
                          <div
                            className="w-6 h-6 rounded"
                            style={{ backgroundColor: features.tailColor }}
                          />
                        </div>
                        {features.accessory && (
                          <div className="text-gray-400">
                            Accessory: <span className="text-white capitalize">{features.accessory.replace('-', ' ')}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  )
}

