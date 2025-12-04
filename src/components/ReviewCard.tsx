import { Star } from 'lucide-react'
import Image from 'next/image'
import { format } from 'date-fns'

interface ReviewCardProps {
  review: {
    _id: string
    rating: number
    comment: string
    user?: {
      name: string
      image?: string
    }
    createdAt: string
  }
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <div className="p-4 border border-gray-200 rounded-lg">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden flex-shrink-0">
          {review.user?.image ? (
            <Image
              src={review.user.image}
              alt={review.user.name}
              width={48}
              height={48}
              className="object-cover"
            />
          ) : (
            <span className="text-lg font-semibold text-gray-600">
              {review.user?.name?.charAt(0).toUpperCase() || 'U'}
            </span>
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h4 className="font-semibold">{review.user?.name || 'Anonymous'}</h4>
              <p className="text-sm text-gray-500">
                {format(new Date(review.createdAt), 'MMM dd, yyyy')}
              </p>
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < review.rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
          <p className="text-gray-700">{review.comment}</p>
        </div>
      </div>
    </div>
  )
}

