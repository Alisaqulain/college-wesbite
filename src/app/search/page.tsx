'use client'

import { useState, useEffect, useCallback, Suspense, useRef } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, Loader2 } from 'lucide-react'
import Image from 'next/image'
import CollegeCard from '@/components/CollegeCard'
import CourseCard from '@/components/CourseCard'
import Link from 'next/link'

interface SearchResult {
  colleges: any[]
  courses: any[]
  blogs: any[]
}

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState(searchParams.get('q') || '')
  const [results, setResults] = useState<SearchResult>({ colleges: [], courses: [], blogs: [] })
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState<'all' | 'colleges' | 'courses' | 'blogs'>('all')

  const performSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setResults({ colleges: [], courses: [], blogs: [] })
      return
    }

    setLoading(true)
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
      if (response.ok) {
        const data = await response.json()
        setResults(data)
      }
    } catch (error) {
      console.error('Search error:', error)
    } finally {
      setLoading(false)
    }
  }, [])

  const debounceTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  const debouncedSearch = useCallback((searchQuery: string) => {
    if (debounceTimeoutRef.current) {
      clearTimeout(debounceTimeoutRef.current)
    }
    debounceTimeoutRef.current = setTimeout(() => {
      performSearch(searchQuery)
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`, { scroll: false })
    }, 300)
  }, [performSearch, router])

  useEffect(() => {
    if (query) {
      debouncedSearch(query)
    } else {
      setResults({ colleges: [], courses: [], blogs: [] })
    }
  }, [query, debouncedSearch])

  useEffect(() => {
    const q = searchParams.get('q')
    if (q) {
      setQuery(q)
      performSearch(q)
    }
  }, [searchParams, performSearch])

  const totalResults = results.colleges.length + results.courses.length + results.blogs.length

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-4">Search</h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search colleges, courses, articles..."
            className="input-field pl-12 pr-4 py-3 text-lg"
            autoFocus
          />
          {loading && (
            <Loader2 className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 animate-spin" />
          )}
        </div>
      </div>

      {query && (
        <>
          <div className="mb-6 flex gap-4 border-b border-gray-200">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'all'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              All ({totalResults})
            </button>
            <button
              onClick={() => setActiveTab('colleges')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'colleges'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Colleges ({results.colleges.length})
            </button>
            <button
              onClick={() => setActiveTab('courses')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'courses'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Courses ({results.courses.length})
            </button>
            <button
              onClick={() => setActiveTab('blogs')}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === 'blogs'
                  ? 'border-primary-600 text-primary-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900'
              }`}
            >
              Articles ({results.blogs.length})
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary-600 mb-4" />
              <p className="text-gray-600">Searching...</p>
            </div>
          ) : totalResults === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg mb-4">No results found for &quot;{query}&quot;</p>
              <p className="text-gray-500">Try different keywords or browse our categories</p>
            </div>
          ) : (
            <div className="space-y-8">
              {(activeTab === 'all' || activeTab === 'colleges') && results.colleges.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Colleges</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.colleges.map((college: any) => (
                      <CollegeCard key={college._id} college={college} />
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'courses') && results.courses.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Courses</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.courses.map((course: any) => (
                      <CourseCard key={course._id} course={course} />
                    ))}
                  </div>
                </div>
              )}

              {(activeTab === 'all' || activeTab === 'blogs') && results.blogs.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Articles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {results.blogs.map((blog: any) => (
                      <Link
                        key={blog._id}
                        href={`/blog/${blog.slug}`}
                        className="card hover:shadow-lg transition-shadow"
                      >
                        {blog.image && (
                          <div className="relative h-48 mb-4 rounded-lg overflow-hidden">
                            <Image
                              src={blog.image}
                              alt={blog.title}
                              fill
                              className="object-cover"
                            />
                          </div>
                        )}
                        <h3 className="text-xl font-semibold mb-2">{blog.title}</h3>
                        <p className="text-gray-600 text-sm mb-4">{blog.excerpt}</p>
                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <span>{blog.category}</span>
                          <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </>
      )}

      {!query && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">Start typing to search for colleges, courses, and articles</p>
        </div>
      )}
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  )
}

