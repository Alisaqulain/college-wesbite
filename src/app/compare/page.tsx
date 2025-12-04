'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSession } from 'next-auth/react'
import CompareTable from '@/components/CompareTable'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import toast from 'react-hot-toast'

function CompareContent() {
  const { data: session } = useSession()
  const searchParams = useSearchParams()
  const [colleges, setColleges] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const collegeIds = searchParams.get('ids')?.split(',') || []
    if (collegeIds.length > 0) {
      fetchColleges(collegeIds)
    } else {
      // Try to get from localStorage
      const saved = localStorage.getItem('compareColleges')
      if (saved) {
        const ids = JSON.parse(saved)
        if (ids.length > 0) {
          fetchColleges(ids)
        } else {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    }
  }, [searchParams])

  const fetchColleges = async (ids: string[]) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/colleges?ids=${ids.join(',')}`)
      if (response.ok) {
        const data = await response.json()
        setColleges(data.colleges || [])
      }
    } catch (error) {
      toast.error('Failed to load colleges')
    } finally {
      setLoading(false)
    }
  }

  const handleRemove = (collegeId: string) => {
    const updated = colleges.filter((c) => c._id !== collegeId)
    setColleges(updated)
    localStorage.setItem('compareColleges', JSON.stringify(updated.map((c) => c._id)))
    if (updated.length === 0) {
      localStorage.removeItem('compareColleges')
    }
  }

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Compare Colleges</h1>
        <p className="text-gray-600">Compare up to 3 colleges side by side</p>
      </div>

      {colleges.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg mb-4">No colleges selected for comparison</p>
          <Link href="/colleges" className="btn-primary inline-block">
            Browse Colleges
          </Link>
        </div>
      ) : (
        <>
          {colleges.length > 3 && (
            <div className="mb-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                You can compare up to 3 colleges. Please remove some to add new ones.
              </p>
            </div>
          )}
          <CompareTable colleges={colleges.slice(0, 3)} onRemove={handleRemove} />
        </>
      )}
    </div>
  )
}

export default function ComparePage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <CompareContent />
    </Suspense>
  )
}

