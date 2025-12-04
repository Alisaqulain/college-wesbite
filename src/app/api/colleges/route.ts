import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import College from '@/models/College'

export async function GET(request: NextRequest) {
  try {
    await connectDB()

    const searchParams = request.nextUrl.searchParams
    const ids = searchParams.get('ids')
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '12')
    const skip = (page - 1) * limit
    const city = searchParams.get('city')
    const state = searchParams.get('state')
    const type = searchParams.get('type')
    const search = searchParams.get('search')
    const featured = searchParams.get('featured')

    const query: any = {}

    if (ids) {
      const idArray = ids.split(',')
      query._id = { $in: idArray }
    }

    if (city) {
      query['location.city'] = new RegExp(city, 'i')
    }
    if (state) {
      query['location.state'] = new RegExp(state, 'i')
    }
    if (type) {
      query.type = type
    }
    if (featured === 'true') {
      query.featured = true
    }
    if (search) {
      query.$text = { $search: search }
    }

    const [colleges, total] = await Promise.all([
      College.find(query)
        .populate('courses')
        .skip(skip)
        .limit(limit)
        .lean(),
      College.countDocuments(query),
    ])

    return NextResponse.json({
      colleges: JSON.parse(JSON.stringify(colleges)),
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch colleges' },
      { status: 500 }
    )
  }
}

