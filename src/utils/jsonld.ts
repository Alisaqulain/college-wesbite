export function generateCollegeSchema(college: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: college.name,
    description: college.shortDescription,
    url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://edagen.vercel.app'}/colleges/${college.slug}`,
    address: {
      '@type': 'PostalAddress',
      streetAddress: college.location?.address,
      addressLocality: college.location?.city,
      addressRegion: college.location?.state,
      postalCode: college.location?.pincode,
      addressCountry: 'IN',
    },
    telephone: college.contact?.phone,
    email: college.contact?.email,
    foundingDate: college.established?.toString(),
    image: college.images?.[0] || college.logo,
  }
}

export function generateCourseSchema(course: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.shortDescription,
    url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://edagen.vercel.app'}/courses/${course.slug}`,
    provider: {
      '@type': 'Organization',
      name: 'Edagen Admission Hub',
    },
    educationalLevel: course.level,
    timeRequired: course.duration,
    image: course.image,
  }
}

export function generateArticleSchema(blog: any) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.excerpt,
    image: blog.image,
    datePublished: blog.createdAt,
    dateModified: blog.updatedAt || blog.createdAt,
    author: {
      '@type': 'Person',
      name: blog.author?.name,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Edagen Admission Hub',
      logo: {
        '@type': 'ImageObject',
        url: `${process.env.NEXT_PUBLIC_BASE_URL || 'https://edagen.vercel.app'}/logo.png`,
      },
    },
  }
}

