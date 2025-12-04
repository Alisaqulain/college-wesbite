import mongoose, { Schema, Document, Model } from 'mongoose'

export interface ICourse extends Document {
  name: string
  slug: string
  description: string
  shortDescription: string
  duration: string
  level: 'Undergraduate' | 'Postgraduate' | 'Diploma' | 'Certificate'
  specialization?: string
  eligibility: string[]
  admissionProcess: string
  careerProspects: string[]
  colleges: mongoose.Types.ObjectId[]
  image?: string
  featured: boolean
  createdAt: Date
  updatedAt: Date
}

const CourseSchema: Schema = new Schema(
  {
    name: {
      type: String,
      required: [true, 'Course name is required'],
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
    duration: {
      type: String,
      required: true,
    },
    level: {
      type: String,
      enum: ['Undergraduate', 'Postgraduate', 'Diploma', 'Certificate'],
      required: true,
    },
    specialization: String,
    eligibility: [String],
    admissionProcess: String,
    careerProspects: [String],
    colleges: [
      {
        type: Schema.Types.ObjectId,
        ref: 'College',
      },
    ],
    image: String,
    featured: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
)

CourseSchema.index({ name: 'text', description: 'text' })
CourseSchema.index({ featured: 1 })
CourseSchema.index({ level: 1 })

const Course: Model<ICourse> = mongoose.models.Course || mongoose.model<ICourse>('Course', CourseSchema)

export default Course

