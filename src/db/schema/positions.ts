import { pgTable, varchar } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'

export const positions = pgTable('positions', {
  ...baseColumns,
  code: varchar('code', { length: 50 }).notNull().unique(),
  name: varchar('name', { length: 255 }).notNull(),
  nameAr: varchar('name_ar', { length: 255 }),
  description: varchar('description', { length: 255 }),
})
