import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IApplication extends Document {
  user: mongoose.Types.ObjectId
  college: mongoose.Types.ObjectId
  course: mongoose.Types.ObjectId
  status: 'pending' | 'under_review' | 'accepted' | 'rejected'
  personalInfo: {
    name: string
    email: string
    phone: string
    dob: Date
    address: string
  }
  academicInfo: {
    qualification: string
    percentage: number
    year: number
  }
  documents: string[]
  notes?: string
  createdAt: Date
  updatedAt: Date
}

const ApplicationSchema: Schema = new Schema(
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
      required: true,
    },
    status: {
      type: String,
      enum: ['pending', 'under_review', 'accepted', 'rejected'],
      default: 'pending',
    },
    personalInfo: {
      name: { type: String, required: true },
      email: { type: String, required: true },
      phone: { type: String, required: true },
      dob: { type: Date, required: true },
      address: { type: String, required: true },
    },
    academicInfo: {
      qualification: { type: String, required: true },
      percentage: { type: Number, required: true },
      year: { type: Number, required: true },
    },
    documents: [String],
    notes: String,
  },
  {
    timestamps: true,
  }
)

ApplicationSchema.index({ user: 1 })
ApplicationSchema.index({ college: 1 })
ApplicationSchema.index({ status: 1 })

const Application: Model<IApplication> = mongoose.models.Application || mongoose.model<IApplication>('Application', ApplicationSchema)

export default Application

