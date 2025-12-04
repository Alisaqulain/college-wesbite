'use client'

import { useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Bookmark, FileText, User, Settings, Heart } from 'lucide-react'
import CollegeCard from '@/components/CollegeCard'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [savedColleges, setSavedColleges] = useState<any[]>([])
  const [applications, setApplications] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/auth/login')
      return
    }

    if (status === 'authenticated') {
      fetchDashboardData()
    }
  }, [status, router])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const [savedRes, appsRes] = await Promise.all([
        fetch('/api/user/saved-colleges'),
        fetch('/api/user/applications'),
      ])

      if (savedRes.ok) {
        const savedData = await savedRes.json()
        setSavedColleges(savedData.colleges || [])
      }

      if (appsRes.ok) {
        const appsData = await appsRes.json()
        setApplications(appsData.applications || [])
      }
    } catch (error) {
      toast.error('Failed to load dashboard data')
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveSaved = async (collegeId: string) => {
    try {
      const response = await fetch(`/api/user/saved-colleges`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ collegeId }),
      })

      if (response.ok) {
        setSavedColleges(savedColleges.filter((c) => c._id !== collegeId))
        toast.success('College removed from saved list')
      }
    } catch (error) {
      toast.error('Failed to remove college')
    }
  }

  if (status === 'loading' || loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!session) {
    return null
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
        <p className="text-gray-600">Welcome back, {session.user?.name}!</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
              <Heart className="w-6 h-6 text-primary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{savedColleges.length}</p>
              <p className="text-gray-600 text-sm">Saved Colleges</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-secondary-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-secondary-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{applications.length}</p>
              <p className="text-gray-600 text-sm">Applications</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <User className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">Active</p>
              <p className="text-gray-600 text-sm">Account Status</p>
            </div>
          </div>
        </div>
      </div>

      {/* Saved Colleges */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">Saved Colleges</h2>
          <Link href="/colleges" className="text-primary-600 hover:text-primary-700 text-sm font-medium">
            Browse More
          </Link>
        </div>
        {savedColleges.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedColleges.map((college: any) => (
              <div key={college._id} className="relative">
                <CollegeCard college={college} />
                <button
                  onClick={() => handleRemoveSaved(college._id)}
                  className="absolute top-2 right-2 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                  aria-label="Remove from saved"
                >
                  <Bookmark className="w-4 h-4 fill-primary-600 text-primary-600" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <Bookmark className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No saved colleges yet</p>
            <Link href="/colleges" className="btn-primary inline-block">
              Browse Colleges
            </Link>
          </div>
        )}
      </div>

      {/* Applications */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">My Applications</h2>
        </div>
        {applications.length > 0 ? (
          <div className="space-y-4">
            {applications.map((app: any) => (
              <div key={app._id} className="card">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-lg">{app.college?.name || 'College'}</h3>
                    <p className="text-gray-600 text-sm">{app.course?.name || 'Course'}</p>
                    <p className="text-gray-500 text-xs mt-1">
                      Applied on {new Date(app.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      app.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      app.status === 'approved' ? 'bg-green-100 text-green-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {app.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="card text-center py-12">
            <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 mb-4">No applications yet</p>
            <Link href="/colleges" className="btn-primary inline-block">
              Start Applying
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}

