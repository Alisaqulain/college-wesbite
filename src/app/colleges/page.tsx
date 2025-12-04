import { Suspense } from 'react'
import CollegeCard from '@/components/CollegeCard'
import Pagination from '@/components/Pagination'
import FiltersSidebar from '@/components/FiltersSidebar'
// import connectDB from '@/lib/mongodb'
// import College from '@/models/College'

interface SearchParams {
  page?: string
  city?: string
  state?: string
  type?: string
  search?: string
}

// async function getColleges(searchParams: SearchParams) {
//   await connectDB()
//   
//   const page = parseInt(searchParams.page || '1')
//   const limit = 12
//   const skip = (page - 1) * limit

//   const query: any = {}

//   if (searchParams.city) {
//     query['location.city'] = new RegExp(searchParams.city, 'i')
//   }
//   if (searchParams.state) {
//     query['location.state'] = new RegExp(searchParams.state, 'i')
//   }
//   if (searchParams.type) {
//     query.type = searchParams.type
//   }
//   if (searchParams.search) {
//     query.$text = { $search: searchParams.search }
//   }

//   const [colleges, total] = await Promise.all([
//     College.find(query).skip(skip).limit(limit).lean(),
//     College.countDocuments(query),
//   ])

//   return {
//     colleges: JSON.parse(JSON.stringify(colleges)),
//     totalPages: Math.ceil(total / limit),
//     currentPage: page,
//   }
// }

// Mock data for frontend-only mode
const mockColleges = [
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
]

export default function CollegesPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  // const { colleges, totalPages, currentPage } = await getColleges(searchParams)
  const colleges = mockColleges
  const totalPages = 1
  const currentPage = 1

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Browse Colleges</h1>
        <p className="text-gray-600">Find the perfect college for your future</p>
      </div>

      <div className="flex gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <Suspense fallback={<div>Loading filters...</div>}>
            <FiltersSidebar />
          </Suspense>
        </aside>

        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {colleges.map((college: any) => (
              <CollegeCard key={college._id} college={college} />
            ))}
          </div>

          {colleges.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No colleges found. Try adjusting your filters.</p>
            </div>
          )}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            baseUrl="/colleges"
            queryParams={searchParams as Record<string, string>}
          />
        </div>
      </div>
    </div>
  )
}

