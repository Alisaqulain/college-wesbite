import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Blog from '@/models/Blog'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit
    const category = searchParams.get('category')
    const featured = searchParams.get('featured')
    const search = searchParams.get('search')

    const query: any = { published: true }

    if (category) {
      query.category = category
    }
    if (featured === 'true') {
      query.featured = true
    }
    if (search) {
      query.$text = { $search: search }
    }

    const [blogs, total] = await Promise.all([
      Blog.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean(),
      Blog.countDocuments(query),
    ])

    return NextResponse.json({
      blogs: JSON.parse(JSON.stringify(blogs)),
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch blogs' },
      { status: 500 }
    )
  }
}

