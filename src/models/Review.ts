import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IReview extends Document {
  user: mongoose.Types.ObjectId
  college: mongoose.Types.ObjectId
  course?: mongoose.Types.ObjectId
  rating: number
  title: string
  content: string
  pros: string[]
  cons: string[]
  verified: boolean
  helpful: number
  createdAt: Date
  updatedAt: Date
}

const ReviewSchema: Schema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    college: {
      type: Schema.Types.ObjectId,
      ref: 'College',
      required: true,
    },
    course: {
      type: Schema.Types.ObjectId,
      ref: 'Course',
    },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
    pros: [String],
    cons: [String],
    verified: {
      type: Boolean,
      default: false,
    },
    helpful: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
)

ReviewSchema.index({ college: 1 })
ReviewSchema.index({ user: 1, college: 1 }, { unique: true })

const Review: Model<IReview> = mongoose.models.Review || mongoose.model<IReview>('Review', ReviewSchema)

export default Review

