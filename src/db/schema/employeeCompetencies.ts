import { pgTable, uuid, numeric, integer } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'
import { employeeAppraisals } from './employeeAppraisals'
import { competencies } from './competencies'

export const employeeCompetencies = pgTable('employee_competencies', {
  ...baseColumns,
  appraisalId: uuid('appraisal_id')
    .notNull()
    .references(() => employeeAppraisals.id, { onDelete: 'restrict' }),
  competencyId: uuid('competency_id')
    .notNull()
    .references(() => competencies.id, { onDelete: 'restrict' }),
  relativeWeight: numeric('relative_weight').notNull(),
  fulfillmentRating: integer('fulfillment_rating'),
  weightedScore: numeric('weighted_score'),
})
