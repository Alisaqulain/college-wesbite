import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICollege extends Document {
  name: string
  slug: string
  description: string
  shortDescription: string
  logo?: string
  images: string[]
  location: {
    city: string
    state: string
    address: string
    pincode: string
  }
  contact: {
    email: string
    phone: string
    website: string
  }
  established: number
  type: 'Public' | 'Private' | 'Deemed'
  accreditation: string[]
  rankings: {
    source: string
    rank: number
    year: number
  }[]
  courses: mongoose.Types.ObjectId[]
  facilities: string[]
  fees: {
    course: mongoose.Types.ObjectId
    amount: number
    currency: string
  }[]
  cutoffs: {
    course: mongoose.Types.ObjectId
    year: number
    category: string
    rank: number
  }[]
  admissionProcess: string
  highlights: string[]
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

const CollegeSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'College name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: true,
      maxlength: 200,
    },
    logo: String,
    images: [String],
    location: {
      city: { type: String, required: true },
      state: { type: String, required: true },
      address: { type: String, required: true },
      pincode: { type: String, required: true },
    },
    contact: {
      email: { type: String, required: true },
      phone: { type: String, required: true },
      website: { type: String, required: true },
    },
    established: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ['Public', 'Private', 'Deemed'],
      required: true,
    },
    accreditation: [String],
    rankings: [
      {
        source: String,
        rank: Number,
        year: Number,
      },
    ],
    courses: [
      {
        type: Schema.Types.ObjectId,
        ref: 'Course',
      },
    ],
    facilities: [String],
    fees: [
      {
        course: { type: Schema.Types.ObjectId, ref: 'Course' },
        amount: Number,
        currency: { type: String, default: 'INR' },
      },
    ],
    cutoffs: [
      {
        course: { type: Schema.Types.ObjectId, ref: 'Course' },
        year: Number,
        category: String,
        rank: Number,
      },
    ],
    admissionProcess: String,
    highlights: [String],
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

CollegeSchema.index({ name: 'text', description: 'text', 'location.city': 'text' })
CollegeSchema.index({ featured: 1 })
CollegeSchema.index({ 'location.city': 1, 'location.state': 1 })

const College: Model<ICollege> = mongoose.models.College || mongoose.model<ICollege>('College', CollegeSchema)

export default College

