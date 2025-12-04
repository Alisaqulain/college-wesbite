'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Star, GraduationCap, DollarSign, Calendar, Users, Award } from 'lucide-react'
import CourseCard from './CourseCard'
import ReviewCard from './ReviewCard'
import FAQSection from './FAQSection'

interface CollegeTabsProps {
  college: any
  reviews: any[]
}

export default function CollegeTabs({ college, reviews }: CollegeTabsProps) {
  const [activeTab, setActiveTab] = useState('overview')

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses' },
    { id: 'fees', label: 'Fees' },
    { id: 'admissions', label: 'Admissions' },
    { id: 'cutoffs', label: 'Cutoffs' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'faqs', label: 'FAQs' },
  ]

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length
    : 0

  return (
    <div>
      {/* Tabs Navigation */}
      <div className="border-b border-gray-200 mb-6">
        <div className="flex overflow-x-auto gap-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 font-medium text-sm whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="card">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">About {college.name}</h2>
              <p className="text-gray-700 leading-relaxed">{college.description}</p>
            </div>

            {college.images && college.images.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {college.images.slice(0, 6).map((img: string, idx: number) => (
                  <div key={idx} className="relative h-48 rounded-lg overflow-hidden">
                    <Image
                      src={img}
                      alt={`${college.name} - Image ${idx + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            )}

            {college.highlights && college.highlights.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-3">Key Highlights</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {college.highlights.map((highlight: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Award className="w-5 h-5 text-primary-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {college.rankings && college.rankings.length > 0 && (
              <div>
                <h3 className="text-xl font-semibold mb-3">Rankings</h3>
                <div className="space-y-2">
                  {college.rankings.map((ranking: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="font-medium">{ranking.source}</span>
                      <span className="text-primary-600 font-semibold">#{ranking.rank} ({ranking.year})</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'courses' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Available Courses</h2>
            {college.courses && college.courses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {college.courses.map((course: any) => (
                  <CourseCard key={course._id} course={course} />
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No courses available yet.</p>
            )}
          </div>
        )}

        {activeTab === 'fees' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Fee Structure</h2>
            {college.fees && college.fees.length > 0 ? (
              <div className="space-y-4">
                {college.fees.map((fee: any, idx: number) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold">{fee.course?.name || 'Course'}</h3>
                        <p className="text-sm text-gray-600">{fee.course?.duration || ''}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold text-primary-600">
                          ₹{fee.amount?.toLocaleString('en-IN')}
                        </p>
                        <p className="text-sm text-gray-600">per year</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">Fee information not available yet.</p>
            )}
          </div>
        )}

        {activeTab === 'admissions' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold mb-4">Admission Process</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 whitespace-pre-line">{college.admissionProcess || 'Admission process details will be updated soon.'}</p>
              </div>
            </div>

            <div className="p-4 bg-primary-50 rounded-lg">
              <h3 className="font-semibold mb-2">Important Dates</h3>
              <p className="text-sm text-gray-600">Please check the official website for the latest admission dates and deadlines.</p>
            </div>
          </div>
        )}

        {activeTab === 'cutoffs' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Previous Year Cutoffs</h2>
            {college.cutoffs && college.cutoffs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="border border-gray-200 px-4 py-2 text-left">Course</th>
                      <th className="border border-gray-200 px-4 py-2 text-left">Category</th>
                      <th className="border border-gray-200 px-4 py-2 text-left">Year</th>
                      <th className="border border-gray-200 px-4 py-2 text-left">Rank</th>
                    </tr>
                  </thead>
                  <tbody>
                    {college.cutoffs.map((cutoff: any, idx: number) => (
                      <tr key={idx}>
                        <td className="border border-gray-200 px-4 py-2">{cutoff.course?.name || 'N/A'}</td>
                        <td className="border border-gray-200 px-4 py-2">{cutoff.category}</td>
                        <td className="border border-gray-200 px-4 py-2">{cutoff.year}</td>
                        <td className="border border-gray-200 px-4 py-2 font-semibold">{cutoff.rank}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-600">Cutoff information not available yet.</p>
            )}
          </div>
        )}

        {activeTab === 'facilities' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Facilities & Infrastructure</h2>
            {college.facilities && college.facilities.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {college.facilities.map((facility: string, idx: number) => (
                  <div key={idx} className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 transition-colors">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-primary-600 rounded-full"></div>
                      <span className="font-medium">{facility}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600">Facility information not available yet.</p>
            )}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold">Student Reviews</h2>
                <div className="flex items-center gap-2 mt-2">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="text-lg font-semibold">{avgRating.toFixed(1)}</span>
                  <span className="text-gray-600">({reviews.length} reviews)</span>
                </div>
              </div>
            </div>
            {reviews.length > 0 ? (
              <div className="space-y-4">
                {reviews.map((review: any) => (
                  <ReviewCard key={review._id} review={review} />
                ))}
              </div>
            ) : (
              <p className="text-gray-600">No reviews yet. Be the first to review!</p>
            )}
          </div>
        )}

        {activeTab === 'faqs' && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
            <FAQSection collegeId={college._id} />
          </div>
        )}
      </div>
    </div>
  )
}

