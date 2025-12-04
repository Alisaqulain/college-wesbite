import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import College from '@/models/College'

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()

    const user = await User.findById((session.user as any).id).populate('savedColleges')

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({
      colleges: JSON.parse(JSON.stringify(user.savedColleges || [])),
    })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to fetch saved colleges' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()

    const { collegeId } = await request.json()

    if (!collegeId) {
      return NextResponse.json({ error: 'College ID is required' }, { status: 400 })
    }

    const user = await User.findById((session.user as any).id)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    if (!user.savedColleges.includes(collegeId)) {
      user.savedColleges.push(collegeId)
      await user.save()
    }

    return NextResponse.json({ message: 'College saved successfully' })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to save college' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions)

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()

    const { collegeId } = await request.json()

    if (!collegeId) {
      return NextResponse.json({ error: 'College ID is required' }, { status: 400 })
    }

    const user = await User.findById((session.user as any).id)

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    user.savedColleges = user.savedColleges.filter(
      (id: any) => id.toString() !== collegeId
    )
    await user.save()

    return NextResponse.json({ message: 'College removed successfully' })
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to remove college' },
      { status: 500 }
    )
  }
}

