'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Beaker, Zap, BarChart3, Lock } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [supabase, setSupabase] = useState<any>(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const client = createClient()
        const { data: { user } } = await client.auth.getUser()
        
        if (user) {
          router.push('/dashboard')
        } else {
          setIsCheckingAuth(false)
        }
      } catch (error) {
        setIsCheckingAuth(false)
      }
    }

    checkAuth()
  }, [router])

  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Navigation */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg">
              <Beaker className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900">DrugLab AI</h1>
          </div>
          <div className="flex gap-4">
            <Button
              variant="outline"
              onClick={() => router.push('/auth/login')}
            >
              Login
            </Button>
            <Button
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => router.push('/auth/sign-up')}
            >
              Sign Up
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">
              AI-Powered Drug Discovery
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Accelerate pharmaceutical research with advanced AI. Generate novel drug candidates,
              predict molecular properties, and optimize compounds in minutes—not months.
            </p>
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700"
              onClick={() => router.push('/auth/sign-up')}
            >
              Get Started Free
            </Button>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            <div className="bg-white rounded-lg p-8 shadow-md">
              <Zap className="text-blue-600 mb-4" size={32} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Fast AI Generation</h3>
              <p className="text-gray-600">
                Generate novel drug candidates in seconds using advanced AI models.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <BarChart3 className="text-green-600 mb-4" size={32} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Property Prediction</h3>
              <p className="text-gray-600">
                Predict binding affinity, solubility, ADME properties, and toxicity scores.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <Beaker className="text-purple-600 mb-4" size={32} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">2D & 3D Visualization</h3>
              <p className="text-gray-600">
                Interactive visualization of molecular structures in 2D and 3D.
              </p>
            </div>

            <div className="bg-white rounded-lg p-8 shadow-md">
              <Lock className="text-orange-600 mb-4" size={32} />
              <h3 className="text-lg font-bold text-gray-900 mb-3">Secure & Private</h3>
              <p className="text-gray-600">
                Your research data is encrypted and stored securely in the cloud.
              </p>
            </div>
          </div>

          {/* How It Works */}
          <div className="bg-white rounded-lg p-12 shadow-lg">
            <h3 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              How It Works
            </h3>
            <div className="grid md:grid-cols-3 gap-12">
              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  1
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Define Your Target
                </h4>
                <p className="text-gray-600">
                  Specify the disease and biological target you want to discover drugs for.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  2
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  AI Generation
                </h4>
                <p className="text-gray-600">
                  Our AI generates novel drug candidates tailored to your specifications.
                </p>
              </div>

              <div className="text-center">
                <div className="bg-blue-100 text-blue-600 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-4">
                  3
                </div>
                <h4 className="text-lg font-bold text-gray-900 mb-3">
                  Analyze Results
                </h4>
                <p className="text-gray-600">
                  Review predicted properties and visualize molecules in 3D for selection.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 mt-20 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p>&copy; 2024 DrugLab AI. Accelerating drug discovery through AI innovation.</p>
        </div>
      </footer>
    </div>
  )
}
