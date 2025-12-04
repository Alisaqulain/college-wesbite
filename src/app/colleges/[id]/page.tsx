import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Phone, Mail, Globe, Calendar, Award, Star } from 'lucide-react'
// import connectDB from '@/lib/mongodb'
// import College from '@/models/College'
// import Course from '@/models/Course'
// import Review from '@/models/Review'
import CollegeTabs from '@/components/CollegeTabs'
import { generateCollegeSchema } from '@/utils/jsonld'

// async function getCollege(idOrSlug: string) {
//   await connectDB()
//   // Try to find by ID first, then by slug
//   let college = await College.findById(idOrSlug).populate('courses').lean()
//   if (!college) {
//     college = await College.findOne({ slug: idOrSlug }).populate('courses').lean()
//   }
//   if (!college) return null
//   return JSON.parse(JSON.stringify(college))
// }

// async function getReviews(collegeId: string) {
//   await connectDB()
//   const reviews = await Review.find({ college: collegeId })
//     .populate('user', 'name image')
//     .limit(10)
//     .lean()
//   return JSON.parse(JSON.stringify(reviews))
// }

// Mock data for frontend-only mode
const mockCollege = {
  _id: '1',
  name: 'Indian Institute of Technology Delhi',
  slug: 'iit-delhi',
  description: 'IIT Delhi is one of the premier engineering institutes in India, established in 1961.',
  shortDescription: 'Premier engineering institute in Delhi',
  images: ['https://via.placeholder.com/800x600?text=IIT+Delhi'],
  location: {
    city: 'New Delhi',
    state: 'Delhi',
    address: 'Hauz Khas',
    pincode: '110016',
  },
  contact: {
    email: 'info@iitd.ac.in',
    phone: '+91-11-2659-7135',
    website: 'https://www.iitd.ac.in',
  },
  established: 1961,
  type: 'Public',
  accreditation: ['AICTE', 'UGC'],
  courses: [],
  facilities: ['Library', 'Hostel', 'Sports Complex'],
  fees: [],
  cutoffs: [],
  admissionProcess: 'Admission through JEE Advanced.',
  highlights: ['Top-ranked engineering institute', 'Excellent placement record'],
}

export function generateMetadata({ params }: { params: { id: string } }) {
  // const college = await getCollege(params.id)
  // if (!college) return {}
  const college = mockCollege

  return {
    title: `${college.name} - Edagen Admission Hub`,
    description: college.shortDescription,
    openGraph: {
      title: college.name,
      description: college.shortDescription,
      images: college.images?.length > 0 ? [college.images[0]] : [],
    },
  }
}

export default function CollegeDetailPage({ params }: { params: { id: string } }) {
  // const college = await getCollege(params.id)
  // if (!college) {
  //   notFound()
  // }
  // const reviews = await getReviews(college._id)
  const college = mockCollege
  const reviews: any[] = []

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum: number, r: any) => sum + r.rating, 0) / reviews.length
    : 0

  const jsonLd = generateCollegeSchema(college)

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <div className="relative h-96 bg-gray-900">
        {college.images && college.images.length > 0 && (
          <Image
            src={college.images[0]}
            alt={college.name}
            fill
            className="object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-end pb-8">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{college.name}</h1>
            <div className="flex items-center gap-4 text-lg">
              <div className="flex items-center gap-1">
                <MapPin className="w-5 h-5" />
                <span>{college.location.city}, {college.location.state}</span>
              </div>
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                <span>{avgRating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <CollegeTabs college={college} reviews={reviews} />
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Quick Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>Established: {college.established}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-gray-400" />
                  <span>Type: {college.type}</span>
                </div>
                {college.accreditation && college.accreditation.length > 0 && (
                  <div>
                    <span className="font-medium">Accreditation: </span>
                    <span>{college.accreditation.join(', ')}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Contact Info */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Contact Information</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-gray-400 mt-1" />
                  <span>{college.location.address}, {college.location.city}, {college.location.state} - {college.location.pincode}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <a href={`tel:${college.contact.phone}`} className="hover:text-primary-600">
                    {college.contact.phone}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-gray-400" />
                  <a href={`mailto:${college.contact.email}`} className="hover:text-primary-600">
                    {college.contact.email}
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-gray-400" />
                  <a href={college.contact.website} target="_blank" rel="noopener noreferrer" className="hover:text-primary-600">
                    Visit Website
                  </a>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Link
              href={`/colleges/${college.slug}/apply`}
              className="block w-full btn-primary text-center"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

