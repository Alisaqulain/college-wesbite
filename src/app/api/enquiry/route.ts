import { NextRequest, NextResponse } from 'next/server'
import connectDB from '@/lib/mongodb'
import Application from '@/models/Application'

export async function POST(request: NextRequest) {
  try {
    await connectDB()

    const body = await request.json()
    const { name, email, phone, collegeId, courseId, message } = body

    if (!name || !email || !collegeId) {
      return NextResponse.json(
        { error: 'Name, email, and college are required' },
        { status: 400 }
      )
    }

    const application = await Application.create({
      name,
      email,
      phone,
      college: collegeId,
      course: courseId,
      message,
      status: 'pending',
    })

    return NextResponse.json(
      {
        message: 'Enquiry submitted successfully',
        application: {
          id: application._id,
        },
      },
      { status: 201 }
    )
  } catch (error: any) {
    return NextResponse.json(
      { error: error.message || 'Failed to submit enquiry' },
      { status: 500 }
    )
  }
}

