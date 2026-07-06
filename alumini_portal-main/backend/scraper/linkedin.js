import axios from 'axios'
import { ensureScrapeEnv } from '../config/env.js'

export default async function getLinkedIn(profile_name) {
  ensureScrapeEnv()

  const options = {
    method: 'GET',
    url: process.env.SCRAPE_URL,
    params: {
      username: profile_name,
    },
    headers: {
      'x-rapidapi-key': process.env.RAPID_API_KEY,
      'x-rapidapi-host': process.env.RAPID_API_HOST,
    },
  }

  try {
    const response = await axios.request(options)
    const data = response.data?.data

    const name = data?.basic_info?.fullname || 'Name not found'

    const experiences = (data?.experience || []).map((exp) => ({
      title: exp.title,
      company: exp.company,
      duration: exp.duration,
      location: exp.location,
      start_date: exp.start_date,
      end_date: exp.end_date,
      is_current: exp.is_current,
    }))
    console.log(name, experiences)
    return { name, experiences }
  } catch (error) {
    console.error('Error fetching LinkedIn profile:', error)
    throw error
  }
}
