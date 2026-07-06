import mongoose from 'mongoose'
import { ensureEnvVars } from '../config/env.js'

const connectDB = async () => {
  try {
    ensureEnvVars(['MONGO_URI'])
    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected successfully')
  } catch (err) {
    console.error(err.message)
    process.exit(1)
  }
}

export default connectDB
