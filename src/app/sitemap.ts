import { MetadataRoute } from 'next'
// import connectDB from '@/lib/mongodb'
// import College from '@/models/College'
// import Course from '@/models/Course'
// import Blog from '@/models/Blog'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'https://edagen.vercel.app'

  // await connectDB()

  // const [colleges, courses, blogs] = await Promise.all([
  //   College.find({}).select('slug updatedAt').lean(),
  //   Course.find({}).select('slug updatedAt').lean(),
  //   Blog.find({ published: true }).select('slug updatedAt').lean(),
  // ])

  const routes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${baseUrl}/colleges`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/courses`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/search`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.6,
    },
  ]

  // Add college pages
  // colleges.forEach((college: any) => {
  //   routes.push({
  //     url: `${baseUrl}/colleges/${college.slug}`,
  //     lastModified: new Date(college.updatedAt),
  //     changeFrequency: 'weekly',
  //     priority: 0.8,
  //   })
  // })

  // Add course pages
  // courses.forEach((course: any) => {
  //   routes.push({
  //     url: `${baseUrl}/courses/${course.slug}`,
  //     lastModified: new Date(course.updatedAt),
  //     changeFrequency: 'weekly',
  //     priority: 0.8,
  //   })
  // })

  // Add blog pages
  // blogs.forEach((blog: any) => {
  //   routes.push({
  //     url: `${baseUrl}/blog/${blog.slug}`,
  //     lastModified: new Date(blog.updatedAt),
  //     changeFrequency: 'monthly',
  //     priority: 0.7,
  //   })
  // })

  return routes
}

