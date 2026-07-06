import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import cookieParser from 'cookie-parser'
import csvUploadRoutes from './routes/csvUpload.js'
import getDetailsRoutes from './routes/Details.js'
import authRoutes from './routes/auth.js'
import apiUsageRoutes from './routes/apiUsage.js'
import connectDB from './database/database.js'
import scrapeLinkedIn from './scraper/linkedin.js'
import Student from './database/studentSchema.js'
import { ensureStartupEnv, getAllowedOrigins } from './config/env.js'

dotenv.config({
  path: './.env',
})

ensureStartupEnv()

const app = express()
const allowedOrigins = getAllowedOrigins()
const corsOptions = {
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true)
    }

    return callback(new Error(`Origin ${origin} is not allowed by CORS`))
  },
  credentials: true,
}

app.use(express.json())
app.use(cookieParser())

connectDB()

app.use(cors(corsOptions))
app.options('*', cors(corsOptions))

app.use('/api', csvUploadRoutes)
app.use('/api', getDetailsRoutes)
app.use('/api/auth', authRoutes)
app.use('/api', apiUsageRoutes)

app.post('/scrape', async (req, res) => {
  const profileId = req.body.profileid || req.body.profileUrl
  const { collegeId } = req.body

  if (!profileId) {
    return res.status(400).json({ error: 'Profile ID or profile URL is required' })
  }

  try {
    const result = await scrapeLinkedIn(profileId)

    if (collegeId && result?.experiences?.length) {
      const currentExperience =
        result.experiences.find((experience) => experience.is_current) || result.experiences[0]
      const placementCompanyDetails =
        currentExperience.title +
        (currentExperience.company ? ` at ${currentExperience.company}` : '')

      await Student.updateOne(
        { collegeId },
        { $set: { placementCompanyDetails } },
        { upsert: false }
      )

      result.placementCompanyDetails = placementCompanyDetails
    }

    return res.json({ ...result, dbUpdated: Boolean(collegeId) })
  } catch (error) {
    console.error('Scraping failed:', error.message)
    return res.status(500).json({ error: 'Failed to scrape profile' })
  }
})

app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

export default app
