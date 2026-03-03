import { pgEnum } from 'drizzle-orm/pg-core'

export const roleEnum = pgEnum('user_role', [
  'employee',
  'manager',
  'hr',
  'director',
  'admin',
])

export const appraisalStatusEnum = pgEnum('appraisal_status', [
  'draft',
  'submitted',
  'manager_review',
  'hr_review',
  'closed',
])

export const pipStatusEnum = pgEnum('pip_status', [
  'active',
  'completed',
  'failed',
])

export const authProviderEnum = pgEnum('auth_provider', ['local', 'ad'])
