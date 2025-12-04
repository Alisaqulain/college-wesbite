import Image from 'next/image'
import Link from 'next/link'
import { MapPin, Star, GraduationCap } from 'lucide-react'
import { ICollege } from '@/models/College'

interface CollegeCardProps {
  college: ICollege
}

export default function CollegeCard({ college }: CollegeCardProps) {
  const avgRating = 4.5 // This would come from reviews in a real app

  return (
    <Link href={`/colleges/${college.slug}`}>
      <div className="card hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="relative h-48 w-full mb-4 rounded-lg overflow-hidden bg-gray-200">
          {college.images && college.images.length > 0 ? (
            <Image
              src={college.images[0]}
              alt={college.name}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <GraduationCap className="w-16 h-16 text-gray-400" />
            </div>
          )}
          {college.featured && (
            <span className="absolute top-2 right-2 bg-primary-600 text-white text-xs px-2 py-1 rounded">
              Featured
            </span>
          )}
        </div>

        <h3 className="text-xl font-semibold mb-2 line-clamp-1">{college.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{college.shortDescription}</p>

        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{college.location.city}, {college.location.state}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-sm font-medium">{avgRating}</span>
          </div>
          <span className="text-sm text-gray-600">{college.type}</span>
        </div>
      </div>
    </Link>
  )
}

