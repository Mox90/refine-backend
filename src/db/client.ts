//import { neon } from '@neondatabase/serverless'
//import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from './schema/index'
import { env } from '../config/env'
import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL is not defined')
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export const db = drizzle(pool, {
  schema,
  logger: env.NODE_ENV !== 'production', // turn off in production
})

export { pool }
