import express from 'express'
import ApiUsage from '../database/apiUsageSchema.js'

const router = express.Router()
const MONTHLY_LIMIT = 450

//current usage
router.get('/linkedin-usage', async (req, res) => {
  let usage = await ApiUsage.findOne()
  if (!usage) {
    usage = new ApiUsage()
    await usage.save()
  }
  const now = new Date()
  if (usage.lastReset.getMonth() !== now.getMonth() || usage.lastReset.getFullYear() !== now.getFullYear()) {
    usage.count = 0
    usage.lastReset = now
    await usage.save()
  }
  res.json({ count: usage.count, limit: MONTHLY_LIMIT })
})

router.post('/linkedin-usage/increment', async (req, res) => {
  let usage = await ApiUsage.findOne()
  if (!usage) {
    usage = new ApiUsage()
  }
  const now = new Date()
  if (usage.lastReset.getMonth() !== now.getMonth() || usage.lastReset.getFullYear() !== now.getFullYear()) {
    usage.count = 0
    usage.lastReset = now
  }
  if (usage.count < MONTHLY_LIMIT) {
    usage.count++
    await usage.save()
    res.json({ success: true, count: usage.count, limit: MONTHLY_LIMIT })
  } else {
    res.status(429).json({ success: false, message: 'Monthly limit reached', count: usage.count, limit: MONTHLY_LIMIT })
  }
})

export default router
