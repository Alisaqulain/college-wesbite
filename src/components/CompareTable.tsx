'use client'

import Link from 'next/link'
import Image from 'next/image'
import { X, MapPin, Star, Award } from 'lucide-react'
import College from '@/models/College'

interface CompareTableProps {
  colleges: any[]
  onRemove: (collegeId: string) => void
}

export default function CompareTable({ colleges, onRemove }: CompareTableProps) {
  if (colleges.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600 text-lg mb-4">No colleges selected for comparison</p>
        <Link href="/colleges" className="btn-primary inline-block">
          Browse Colleges
        </Link>
      </div>
    )
  }

  const getAvgRating = (college: any) => {
    // This would need to fetch reviews, for now return 0
    return 0
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50">
            <th className="border border-gray-200 px-4 py-3 text-left">College</th>
            {colleges.map((college) => (
              <th key={college._id} className="border border-gray-200 px-4 py-3 text-left relative">
                <button
                  onClick={() => onRemove(college._id)}
                  className="absolute top-2 right-2 p-1 hover:bg-gray-200 rounded transition-colors"
                  aria-label="Remove college"
                >
                  <X className="w-4 h-4" />
                </button>
                <Link href={`/colleges/${college.slug || college._id}`} className="block">
                  <div className="flex items-center gap-3 mb-2">
                    {college.logo && (
                      <Image
                        src={college.logo}
                        alt={college.name}
                        width={40}
                        height={40}
                        className="rounded"
                      />
                    )}
                    <div>
                      <h3 className="font-semibold text-sm">{college.name}</h3>
                    </div>
                  </div>
                </Link>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Location</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3">
                <div className="flex items-center gap-1 text-sm">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{college.location?.city}, {college.location?.state}</span>
                </div>
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Type</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3 text-sm">
                {college.type}
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Established</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3 text-sm">
                {college.established}
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Rating</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="text-sm">{getAvgRating(college).toFixed(1)}</span>
                </div>
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Accreditation</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3 text-sm">
                {college.accreditation?.join(', ') || 'N/A'}
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Courses</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3 text-sm">
                {college.courses?.length || 0} courses
              </td>
            ))}
          </tr>
          <tr>
            <td className="border border-gray-200 px-4 py-3 font-medium bg-gray-50">Action</td>
            {colleges.map((college) => (
              <td key={college._id} className="border border-gray-200 px-4 py-3">
                <Link
                  href={`/colleges/${college.slug || college._id}`}
                  className="btn-primary text-sm inline-block"
                >
                  View Details
                </Link>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

