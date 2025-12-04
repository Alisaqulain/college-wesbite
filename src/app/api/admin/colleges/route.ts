// Backend code commented out for frontend-only mode
import { NextRequest, NextResponse } from 'next/server'
// import { getServerSession } from 'next-auth'
// import { authOptions } from '@/lib/auth'
// import connectDB from '@/lib/mongodb'
// import College from '@/models/College'
// import { slugify } from '@/utils/slugify'

export async function GET(request: NextRequest) {
  // Backend code commented out for frontend-only mode
  return NextResponse.json({ error: 'Backend disabled' }, { status: 503 })
  
  // try {
  //   const session = await getServerSession(authOptions)

  //   if (!session?.user) {
  //     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  //   }

  //   const user = session.user as any
  //   if (user.role !== 'admin') {
  //     return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  //   }

  //   await connectDB()

  //   const searchParams = request.nextUrl.searchParams
  //   const page = parseInt(searchParams.get('page') || '1')
  //   const limit = parseInt(searchParams.get('limit') || '20')
  //   const skip = (page - 1) * limit

  //   const [colleges, total] = await Promise.all([
  //     College.find().skip(skip).limit(limit).lean(),
  //     College.countDocuments(),
  //   ])

  //   return NextResponse.json({
  //     colleges: JSON.parse(JSON.stringify(colleges)),
  //     total,
  //     totalPages: Math.ceil(total / limit),
  //     currentPage: page,
  //   })
  // } catch (error: any) {
  //   return NextResponse.json(
  //     { error: error.message || 'Failed to fetch colleges' },
  //     { status: 500 }
  //   )
  // }
}

export async function POST(request: NextRequest) {
  // Backend code commented out for frontend-only mode
  return NextResponse.json({ error: 'Backend disabled' }, { status: 503 })
  
  // try {
  //   const session = await getServerSession(authOptions)

  //   if (!session?.user) {
  //     return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  //   }

  //   const user = session.user as any
  //   if (user.role !== 'admin') {
  //     return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  //   }

  //   await connectDB()

  //   const data = await request.json()
  //   const slug = slugify(data.name)

  //   // Check if slug exists
  //   const existing = await College.findOne({ slug })
  //   if (existing) {
  //     return NextResponse.json(
  //       { error: 'College with this name already exists' },
  //       { status: 400 }
  //     )
  //   }

  //   const college = await College.create({
  //     ...data,
  //     slug,
  //   })

  //   return NextResponse.json(
  //     {
  //       message: 'College created successfully',
  //       college: JSON.parse(JSON.stringify(college)),
  //     },
  //     { status: 201 }
  //   )
  // } catch (error: any) {
  //   return NextResponse.json(
  //     { error: error.message || 'Failed to create college' },
  //     { status: 500 }
  //   )
  // }
}

