const STARTUP_ENV_VARS = ['MONGO_URI', 'JWT_SECRET']
const SCRAPE_ENV_VARS = ['SCRAPE_URL', 'RAPID_API_KEY', 'RAPID_API_HOST']
const DEFAULT_CORS_ORIGINS = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://srmap-alumniportal.onrender.com',
]

const getEnvValue = (name) => process.env[name]?.trim()

export const getMissingEnvVars = (names) => names.filter((name) => !getEnvValue(name))

export function ensureEnvVars(names) {
  const missing = getMissingEnvVars(names)
  if (!missing.length) {
    return
  }

  throw new Error(
    `Missing required environment variable(s): ${missing.join(
      ', '
    )}. Create backend/.env from backend/.env.example and try again.`
  )
}

export function ensureStartupEnv() {
  try {
    ensureEnvVars(STARTUP_ENV_VARS)
  } catch (error) {
    console.error(error.message)
    process.exit(1)
  }

  const missingScrapeVars = getMissingEnvVars(SCRAPE_ENV_VARS)
  if (missingScrapeVars.length) {
    console.warn(
      `LinkedIn scraping is disabled until these variables are set: ${missingScrapeVars.join(', ')}`
    )
  }
}

export function ensureScrapeEnv() {
  ensureEnvVars(SCRAPE_ENV_VARS)
}

export function getAllowedOrigins() {
  const configuredOrigins = getEnvValue('CORS_ORIGINS')
  if (!configuredOrigins) {
    return DEFAULT_CORS_ORIGINS
  }

  return configuredOrigins
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean)
}
