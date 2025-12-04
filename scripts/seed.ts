// Backend code commented out for frontend-only mode
// import mongoose from 'mongoose'
// import bcrypt from 'bcryptjs'
// import College from '../src/models/College'
// import Course from '../src/models/Course'
// import Blog from '../src/models/Blog'
// import User from '../src/models/User'
// import { slugify } from '../src/utils/slugify'

// const MONGODB_URI = process.env.MONGODB_URI!

// if (!MONGODB_URI) {
//   throw new Error('Please define MONGODB_URI in your .env.local file')
// }

// Backend seed script commented out for frontend-only mode
async function seed() {
  console.log('Seed script is disabled in frontend-only mode. Backend code has been commented out.')
  process.exit(0)
}

// All backend code below is commented out - uncomment when enabling backend
/*
async function seed() {
  try {
    await mongoose.connect(MONGODB_URI)
    console.log('Connected to MongoDB')

    // Clear existing data
    await College.deleteMany({})
    await Course.deleteMany({})
    await Blog.deleteMany({})
    await User.deleteMany({ email: { $ne: 'admin@edagen.com' } })
    console.log('Cleared existing data')

    // Create admin user
    const adminPassword = await bcrypt.hash('admin123', 12)
    const admin = await User.findOneAndUpdate(
      { email: 'admin@edagen.com' },
      {
        name: 'Admin User',
        email: 'admin@edagen.com',
        password: adminPassword,
        role: 'admin',
      },
      { upsert: true, new: true }
    )
    console.log('Created admin user:', admin.email)

    // ... rest of seed code ...
    
    await mongoose.disconnect()
    process.exit(0)
  } catch (error) {
    console.error('Error seeding database:', error)
    await mongoose.disconnect()
    process.exit(1)
  }
}
*/

// seed() // Commented out for frontend-only mode
