import { Suspense } from 'react'
import CourseCard from '@/components/CourseCard'
import Pagination from '@/components/Pagination'
// import connectDB from '@/lib/mongodb'
// import Course from '@/models/Course'

interface SearchParams {
  page?: string
  level?: string
  search?: string
}

// async function getCourses(searchParams: SearchParams) {
//   await connectDB()
//   
//   const page = parseInt(searchParams.page || '1')
//   const limit = 12
//   const skip = (page - 1) * limit

//   const query: any = {}

//   if (searchParams.level) {
//     query.level = searchParams.level
//   }
//   if (searchParams.search) {
//     query.$text = { $search: searchParams.search }
//   }

//   const [courses, total] = await Promise.all([
//     Course.find(query).skip(skip).limit(limit).lean(),
//     Course.countDocuments(query),
//   ])

//   return {
//     courses: JSON.parse(JSON.stringify(courses)),
//     totalPages: Math.ceil(total / limit),
//     currentPage: page,
//   }
// }

// Mock data for frontend-only mode
const mockCourses = [
  {
    _id: '1',
    name: 'Bachelor of Technology in Computer Science',
    slug: 'btech-computer-science',
    shortDescription: '4-year B.Tech program in Computer Science',
    duration: '4 Years',
    level: 'Undergraduate',
    image: 'https://via.placeholder.com/800x600?text=Computer+Science',
    featured: true,
    colleges: [],
  },
  {
    _id: '2',
    name: 'Master of Business Administration',
    slug: 'mba',
    shortDescription: '2-year MBA program',
    duration: '2 Years',
    level: 'Postgraduate',
    image: 'https://via.placeholder.com/800x600?text=MBA',
    featured: true,
    colleges: [],
  },
]

export default function CoursesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  // const { courses, totalPages, currentPage } = await getCourses(searchParams)
  const courses = mockCourses
  const totalPages = 1
  const currentPage = 1

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Browse Courses</h1>
        <p className="text-gray-600">Explore courses offered by top colleges</p>
      </div>

      {/* Filters */}
      <div className="mb-6 flex gap-4">
        <select className="input-field w-auto">
          <option value="">All Levels</option>
          <option value="Undergraduate">Undergraduate</option>
          <option value="Postgraduate">Postgraduate</option>
          <option value="Diploma">Diploma</option>
          <option value="Certificate">Certificate</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {courses.map((course: any) => (
          <CourseCard key={course._id} course={course} />
        ))}
      </div>

      {courses.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No courses found. Try adjusting your filters.</p>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        baseUrl="/courses"
        queryParams={searchParams as Record<string, string>}
      />
    </div>
  )
}

