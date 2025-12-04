import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Course from '@/models/Course'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit
    const level = searchParams.get('level')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')

    const query: any = {}

    if (level) {
      query.level = level
    }
    if (featured === 'true') {
      query.featured = true
    }
    if (search) {
      query.$text = { $search: search }
    }

    const [courses, total] = await Promise.all([
      Course.find(query)
        .populate('colleges')
        .skip(skip)
        .limit(limit)
        .lean(),
      Course.countDocuments(query),
    ])

    return NextResponse.json({
      courses: JSON.parse(JSON.stringify(courses)),
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch courses' },
      { status: 500 }
    )
  }
}

