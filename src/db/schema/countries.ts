import { pgTable } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'
import { varchar } from 'drizzle-orm/pg-core'
import { char } from 'drizzle-orm/pg-core'

export const countries = pgTable('countries', {
  ...baseColumns,
  name: varchar('name', { length: 100 }).notNull(),
  nameAr: varchar('name_ar', { length: 100 }).notNull(),
  alpha2: char('alpha2', { length: 2 }).notNull(),
  alpha3: char('alpha3', { length: 3 }).notNull().unique(),
  numericCode: char('numeric_code', { length: 3 }).notNull().unique(),
})
