import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import College from '@/models/College'
import Course from '@/models/Course'
import Blog from '@/models/Blog'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams
    const query = searchParams.get('q')

    if (!query || query.trim().length === 0) {
      return NextResponse.json({
        colleges: [],
        courses: [],
        blogs: [],
      })
    }

    const searchRegex = new RegExp(query, 'i')

    const [colleges, courses, blogs] = await Promise.all([
      College.find({
        $or: [
          { name: searchRegex },
          { description: searchRegex },
          { 'location.city': searchRegex },
          { $text: { $search: query } },
        ],
      })
        .limit(10)
        .lean(),
      Course.find({
        $or: [
          { name: searchRegex },
          { description: searchRegex },
          { $text: { $search: query } },
        ],
      })
        .limit(10)
        .lean(),
      Blog.find({
        published: true,
        $or: [
          { title: searchRegex },
          { content: searchRegex },
          { excerpt: searchRegex },
          { $text: { $search: query } },
        ],
      })
        .limit(10)
        .lean(),
    ])

    // Format for SearchBox autocomplete
    const results = [
      ...colleges.slice(0, 5).map((c: any) => ({
        id: c._id.toString(),
        name: c.name,
        type: 'college' as const,
        slug: c.slug || c._id.toString(),
      })),
      ...courses.slice(0, 5).map((c: any) => ({
        id: c._id.toString(),
        name: c.name,
        type: 'course' as const,
        slug: c.slug || c._id.toString(),
      })),
    ]

    return NextResponse.json({
      results,
      colleges: JSON.parse(JSON.stringify(colleges)),
      courses: JSON.parse(JSON.stringify(courses)),
      blogs: JSON.parse(JSON.stringify(blogs)),
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Search failed' },
      { status: 500 }
    )
  }
}

