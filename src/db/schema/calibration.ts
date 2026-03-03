import { pgTable, uuid, numeric, text } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'
import { employeeAppraisals } from './employeeAppraisals'

export const calibrationAdjustments = pgTable('calibration_adjustments', {
  ...baseColumns,
  appraisalId: uuid('appraisal_id')
    .notNull()
    .references(() => employeeAppraisals.id, { onDelete: 'restrict' }),
  originalScore: numeric('original_score'),
  adjustedScore: numeric('adjusted_score'),
  justification: text('justification').notNull(),
})
