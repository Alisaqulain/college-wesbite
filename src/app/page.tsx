import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, Search, GraduationCap, BookOpen, TrendingUp, Users } from 'lucide-react'
import SearchBox from '@/components/SearchBox'
import CollegeCard from '@/components/CollegeCard'
// import connectDB from '@/lib/mongodb'
// import College from '@/models/College'

// async function getFeaturedColleges() {
//   await connectDB()
//   const colleges = await College.find({ featured: true }).limit(6).lean()
//   return JSON.parse(JSON.stringify(colleges))
// }

// Mock data for frontend-only mode
const mockFeaturedColleges = [
  {
    _id: '1',
    name: 'Indian Institute of Technology Delhi',
    slug: 'iit-delhi',
    shortDescription: 'Premier engineering institute in Delhi',
    images: ['https://via.placeholder.com/800x600?text=IIT+Delhi'],
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Public',
    featured: true,
  },
  {
    _id: '2',
    name: 'Delhi University',
    slug: 'delhi-university',
    shortDescription: 'Premier university in Delhi',
    images: ['https://via.placeholder.com/800x600?text=Delhi+University'],
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Public',
    featured: true,
  },
  {
    _id: '3',
    name: 'All India Institute of Medical Sciences',
    slug: 'aiims-delhi',
    shortDescription: 'Premier medical institute',
    images: ['https://via.placeholder.com/800x600?text=AIIMS'],
    location: { city: 'New Delhi', state: 'Delhi' },
    type: 'Public',
    featured: true,
  },
]

export default function HomePage() {
  const featuredColleges = mockFeaturedColleges // await getFeaturedColleges()

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-secondary-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Find Your Perfect College
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              Your trusted partner in shaping your career
            </p>
            <div className="max-w-3xl mx-auto mb-8">
              <SearchBox />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Smart Search</h3>
              <p className="text-gray-600">
                Find colleges and courses that match your preferences
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <GraduationCap className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Expert Guidance</h3>
              <p className="text-gray-600">
                Get personalized advice from education experts
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Compare Options</h3>
              <p className="text-gray-600">
                Compare multiple colleges side by side
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Colleges */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Colleges</h2>
            <Link
              href="/colleges"
              className="flex items-center gap-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              View All <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredColleges.map((college: any) => (
              <CollegeCard key={college._id} college={college} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">500+</div>
              <div className="text-gray-600">Colleges</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">1000+</div>
              <div className="text-gray-600">Courses</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">50K+</div>
              <div className="text-gray-600">Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary-600 mb-2">95%</div>
              <div className="text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-primary-100">
            Join thousands of students who found their perfect college with Edagen
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              href="/colleges"
              className="px-6 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Browse Colleges
            </Link>
            <Link
              href="/auth/register"
              className="px-6 py-3 border-2 border-white text-white rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

