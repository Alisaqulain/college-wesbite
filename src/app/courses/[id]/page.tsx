import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { Clock, GraduationCap, BookOpen, TrendingUp, MapPin } from 'lucide-react'
// import connectDB from '@/lib/mongodb'
// import Course from '@/models/Course'
// import College from '@/models/College'
import CollegeCard from '@/components/CollegeCard'
import { generateCourseSchema } from '@/utils/jsonld'

// async function getCourse(slug: string) {
//   await connectDB()
//   const course = await Course.findOne({ slug }).populate('colleges').lean()
//   if (!course) return null
//   return JSON.parse(JSON.stringify(course))
// }

// Mock data for frontend-only mode
const mockCourse = {
  _id: '1',
  name: 'Bachelor of Technology in Computer Science',
  slug: 'btech-computer-science',
  description: 'A comprehensive 4-year undergraduate program covering computer science fundamentals.',
  shortDescription: '4-year B.Tech program in Computer Science',
  duration: '4 Years',
  level: 'Undergraduate',
  specialization: 'Computer Science',
  eligibility: ['10+2 with Physics, Chemistry, and Mathematics'],
  admissionProcess: 'Admission through JEE Main or state entrance exam.',
  careerProspects: ['Software Engineer', 'Data Scientist', 'Web Developer'],
  image: 'https://via.placeholder.com/800x600?text=Computer+Science',
  colleges: [],
}

export function generateMetadata({ params }: { params: { id: string } }) {
  // const course = await getCourse(params.id)
  // if (!course) return {}
  const course = mockCourse

  return {
    title: `${course.name} - Edagen Admission Hub`,
    description: course.shortDescription,
    openGraph: {
      title: course.name,
      description: course.shortDescription,
      images: course.image ? [course.image] : [],
    },
  }
}

export default function CourseDetailPage({ params }: { params: { id: string } }) {
  // const course = await getCourse(params.id)
  // if (!course) {
  //   notFound()
  // }
  const course = mockCourse

  const jsonLd = generateCourseSchema(course)

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Section */}
      <div className="relative h-96 bg-gradient-to-br from-primary-600 to-secondary-600">
        {course.image && (
          <Image
            src={course.image}
            alt={course.name}
            fill
            className="object-cover opacity-20"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 h-full flex items-end pb-8">
          <div className="text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">{course.name}</h1>
            <p className="text-xl text-white/90">{course.shortDescription}</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Overview */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Course Overview</h2>
              <div className="prose max-w-none">
                <p className="text-gray-700 leading-relaxed whitespace-pre-line">{course.description}</p>
              </div>
            </div>

            {/* Key Information */}
            <div className="card">
              <h2 className="text-2xl font-bold mb-4">Key Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-600">Duration</p>
                    <p className="font-semibold">{course.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-primary-600" />
                  <div>
                    <p className="text-sm text-gray-600">Level</p>
                    <p className="font-semibold">{course.level}</p>
                  </div>
                </div>
                {course.specialization && (
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-primary-600" />
                    <div>
                      <p className="text-sm text-gray-600">Specialization</p>
                      <p className="font-semibold">{course.specialization}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Eligibility */}
            {course.eligibility && course.eligibility.length > 0 && (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4">Eligibility Criteria</h2>
                <ul className="space-y-2">
                  {course.eligibility.map((req: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-primary-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Admission Process */}
            {course.admissionProcess && (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4">Admission Process</h2>
                <div className="prose max-w-none">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-line">{course.admissionProcess}</p>
                </div>
              </div>
            )}

            {/* Career Prospects */}
            {course.careerProspects && course.careerProspects.length > 0 && (
              <div className="card">
                <h2 className="text-2xl font-bold mb-4">Career Prospects</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {course.careerProspects.map((prospect: string, idx: number) => (
                    <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-primary-600" />
                        <span className="font-medium">{prospect}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Info */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Quick Information</h3>
              <div className="space-y-3 text-sm">
                <div>
                  <span className="text-gray-600">Duration:</span>
                  <span className="ml-2 font-medium">{course.duration}</span>
                </div>
                <div>
                  <span className="text-gray-600">Level:</span>
                  <span className="ml-2 font-medium">{course.level}</span>
                </div>
                {course.specialization && (
                  <div>
                    <span className="text-gray-600">Specialization:</span>
                    <span className="ml-2 font-medium">{course.specialization}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Colleges Offering This Course */}
        {course.colleges && course.colleges.length > 0 && (
          <div className="mt-12">
            <h2 className="text-3xl font-bold mb-6">Colleges Offering This Course</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {course.colleges.map((college: any) => (
                <CollegeCard key={college._id} college={college} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

