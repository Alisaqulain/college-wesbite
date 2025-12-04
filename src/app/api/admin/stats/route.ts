import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/mongodb'
import College from '@/models/College'
import Course from '@/models/Course'
import Blog from '@/models/Blog'
import Application from '@/models/Application'
import User from '@/models/User'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const user = session.user as any
    if (user.role !== 'admin') {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    await connectDB()

    const [colleges, courses, blogs, applications, users] = await Promise.all([
      College.countDocuments(),
      Course.countDocuments(),
      Blog.countDocuments(),
      Application.countDocuments(),
      User.countDocuments(),
    ])

    return NextResponse.json({
      colleges,
      courses,
      blogs,
      applications,
      users,
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}

