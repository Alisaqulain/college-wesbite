import { notFound } from 'next/navigation'
import Image from 'next/image'
import { Calendar, User, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
// import connectDB from '@/lib/mongodb'
// import Blog from '@/models/Blog'
import { format } from 'date-fns'
import { generateArticleSchema } from '@/utils/jsonld'

// async function getBlog(slug: string) {
//   await connectDB()
//   const blog = await Blog.findOne({ slug, published: true }).lean()
//   if (!blog) return null
//   return JSON.parse(JSON.stringify(blog))
// }

// Mock data for frontend-only mode
const mockBlog = {
  _id: '1',
  title: 'How to Choose the Right College for Your Career',
  slug: 'how-to-choose-right-college',
  excerpt: 'A comprehensive guide to help you make an informed decision when selecting a college.',
  content: '<h2>Introduction</h2><p>Choosing the right college is one of the most important decisions you\'ll make.</p>',
  image: 'https://via.placeholder.com/800x400?text=College+Selection',
  category: 'Admission Guide',
  author: { name: 'Dr. Priya Sharma' },
  tags: ['college selection', 'admission'],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  // const blog = await getBlog(params.slug)
  // if (!blog) return {}
  const blog = mockBlog

  return {
    title: `${blog.title} - Edagen Admission Hub`,
    description: blog.excerpt,
    openGraph: {
      title: blog.title,
      description: blog.excerpt,
      images: blog.image ? [blog.image] : [],
      type: 'article',
    },
  }
}

export default function BlogDetailPage({ params }: { params: { slug: string } }) {
  // const blog = await getBlog(params.slug)
  // if (!blog) {
  //   notFound()
  // }
  const blog = mockBlog

  const jsonLd = generateArticleSchema(blog)

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-primary-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      <article>
        <div className="mb-6">
          <span className="inline-block px-3 py-1 bg-primary-100 text-primary-700 text-sm font-medium rounded-full mb-4">
            {blog.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{blog.title}</h1>
          <div className="flex items-center gap-6 text-gray-600 mb-6">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{blog.author.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{format(new Date(blog.createdAt), 'MMMM dd, yyyy')}</span>
            </div>
          </div>
        </div>

        {blog.image && (
          <div className="relative h-96 mb-8 rounded-lg overflow-hidden">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        <div className="prose prose-lg max-w-none">
          <div
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />
        </div>

        {blog.tags && blog.tags.length > 0 && (
          <div className="mt-8 pt-8 border-t border-gray-200">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Tags:</h3>
            <div className="flex flex-wrap gap-2">
              {blog.tags.map((tag: string, idx: number) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  )
}

