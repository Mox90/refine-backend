import 'dotenv/config'

export const env = {
  PORT: process.env.PORT || 8000,
  DATABASE_URL: process.env.DATABASE_URL!,
  NODE_ENV: process.env.NODE_ENV || 'development',
  JWT_SECRET: process.env.JWT_SECRET!,
  AD_URL: process.env.AD_URL!,
  AD_DOMAIN: process.env.AD_DOMAIN!,
}
