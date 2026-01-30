import dotenv from 'dotenv'

dotenv.config({ debug: false, quiet: true })

if (!process.env.URL?.trim()) {
  throw new Error('URL is not defined in the environment variables.')
}

if (!process.env.USER?.trim() || !process.env.PASSWORD?.trim()) {
  throw new Error('USER or PASSWORD is not defined in the environment variables.')
}

export default {
  URL: process.env.URL,
  USER: process.env.USER,
  PASSWORD: process.env.PASSWORD,
}
