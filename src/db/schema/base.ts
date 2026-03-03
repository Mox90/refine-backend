import { integer, timestamp, uuid } from 'drizzle-orm/pg-core'

export const baseColumns = {
  id: uuid('id').defaultRandom().primaryKey(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  archivedAt: timestamp('archived_at'),
  archivedBy: uuid('archived_by'),
  version: integer('version').default(1).notNull(),
}
