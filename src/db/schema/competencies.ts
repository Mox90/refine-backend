import { pgTable, varchar, text, uuid } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'

export const competencies = pgTable('competencies', {
  ...baseColumns,
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
})

export const competencyThemes = pgTable('competency_themes', {
  ...baseColumns,
  competencyId: uuid('competency_id').notNull(),
  themeName: varchar('theme_name', { length: 255 }).notNull(),
  behavioralDescription: text('behavioral_description'),
})
