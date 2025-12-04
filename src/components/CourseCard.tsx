import Image from 'next/image'
import Link from 'next/link'
import { Clock, GraduationCap } from 'lucide-react'
import { ICourse } from '@/models/Course'

interface CourseCardProps {
  course: ICourse
}

export default function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.slug}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden bg-gray-200">
          {course.image ? (
            <Image
              src={course.image}
              alt={course.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <GraduationCap className="w-16 h-16 text-gray-400" />
            </div>
          )}
          {course.featured && (
            <span className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
              Featured
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold mb-2 line-clamp-1">{course.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{course.shortDescription}</p>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{course.duration}</span>
          </div>
          <span className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs">
            {course.level}
          </span>
        </div>

        <div className="text-sm text-gray-600">
          {course.colleges?.length || 0} Colleges
        </div>
      </div>
    </Link>
  )
}

