import Link from 'next/link'
import Image from 'next/image'
import { Calendar, User } from 'lucide-react'
import Pagination from '@/components/Pagination'
// import connectDB from '@/lib/mongodb'
// import Blog from '@/models/Blog'
import { format } from 'date-fns'

interface SearchParams {
  page?: string
  category?: string
}

// async function getBlogs(searchParams: SearchParams) {
//   await connectDB()
//   
//   const page = parseInt(searchParams.page || '1')
//   const limit = 12
//   const skip = (page - 1) * limit

//   const query: any = { published: true }

//   if (searchParams.category) {
//     query.category = searchParams.category
//   }

//   const [blogs, total] = await Promise.all([
//     Blog.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
//     Blog.countDocuments(query),
//   ])

//   return {
//     blogs: JSON.parse(JSON.stringify(blogs)),
//     totalPages: Math.ceil(total / limit),
//     currentPage: page,
//   }
// }

// Mock data for frontend-only mode
const mockBlogs = [
  {
    _id: '1',
    title: 'How to Choose the Right College for Your Career',
    slug: 'how-to-choose-right-college',
    excerpt: 'A comprehensive guide to help you make an informed decision when selecting a college.',
    image: 'https://via.placeholder.com/800x400?text=College+Selection',
    category: 'Admission Guide',
    author: { name: 'Dr. Priya Sharma' },
    createdAt: new Date().toISOString(),
  },
  {
    _id: '2',
    title: 'Understanding Entrance Exams: JEE, NEET, CAT Explained',
    slug: 'understanding-entrance-exams',
    excerpt: 'A detailed overview of major entrance exams in India and how to prepare for them.',
    image: 'https://via.placeholder.com/800x400?text=Entrance+Exams',
    category: 'Exam Preparation',
    author: { name: 'Prof. Rajesh Kumar' },
    createdAt: new Date().toISOString(),
  },
]

export default function BlogPage({
  searchParams,
}: {
  searchParams: SearchParams
}) {
  // const { blogs, totalPages, currentPage } = await getBlogs(searchParams)
  const blogs = mockBlogs
  const totalPages = 1
  const currentPage = 1

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Articles & Guides</h1>
        <p className="text-gray-600">Expert insights and guidance for your college journey</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {blogs.map((blog: any) => (
          <Link
            key={blog._id}
            href={`/blog/${blog.slug}`}
            className="card hover:shadow-lg transition-shadow group"
          >
            {blog.image && (
              <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
            )}
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                {blog.category}
              </span>
            </div>
            <h2 className="text-xl font-semibold mb-2 group-hover:text-primary-600 transition-colors">
              {blog.title}
            </h2>
            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>
            <div className="flex items-center justify-between text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4" />
                <span>{blog.author.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{format(new Date(blog.createdAt), 'MMM dd, yyyy')}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      {blogs.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No articles found.</p>
        </div>
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        baseUrl="/blog"
        queryParams={searchParams as Record<string, string>}
      />
    </div>
  )
}

