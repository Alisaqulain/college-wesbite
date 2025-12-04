import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/mongodb'
import Application from '@/models/Application'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()

    const applications = await Application.find({
      email: (session.user as any).email,
    })
      .populate('college', 'name slug')
      .populate('course', 'name')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({
      applications: JSON.parse(JSON.stringify(applications)),
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch applications' },
      { status: 500 }
    )
  }
}

