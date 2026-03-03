import {
  pgTable,
  varchar,
  uuid,
  integer,
  timestamp,
  boolean,
} from 'drizzle-orm/pg-core'
import { baseColumns } from './base'
import { roleEnum } from './enums'
import { employees } from './employees'

export const users = pgTable('users', {
  ...baseColumns,
  username: varchar('username', { length: 100 }).notNull().unique(),
  role: roleEnum('role').notNull(),
  passwordHash: varchar('password_hash', { length: 255 }),
  authProvider: varchar('auth_provider', { length: 20 })
    .default('local')
    .notNull(), // 'ad' | 'local'
  employeeId: uuid('employee_id').references(() => employees.id, {
    onDelete: 'restrict',
  }),
  failedLoginAttempts: integer('failed_login_attempts').default(0),
  lockedUntil: timestamp('locked_until'),
  lastLoginAt: timestamp('last_login_at'),
  isActive: boolean('is_active').default(true),
})
