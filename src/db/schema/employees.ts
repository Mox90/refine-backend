import { pgTable, uuid, varchar } from 'drizzle-orm/pg-core'
import { baseColumns } from './base'
import { positions } from './positions'
import { departments } from './departments'
import { boolean } from 'drizzle-orm/pg-core'
import { timestamp } from 'drizzle-orm/pg-core'
import { countries } from './countries'

export const employees = pgTable('employees', {
  ...baseColumns,
  employeeNumber: varchar('employee_number', { length: 10 }).notNull().unique(),
  firstName: varchar('first_name', { length: 100 }).notNull(),
  secondName: varchar('second_name', { length: 100 }),
  thirdName: varchar('third_name', { length: 100 }),
  familyName: varchar('family_name', { length: 100 }).notNull(),
  firstNameAr: varchar('first_name_ar', { length: 100 }).notNull(),
  secondNameAr: varchar('second_name_ar', { length: 100 }),
  thirdNameAr: varchar('third_name_ar', { length: 100 }),
  familyNameAr: varchar('family_name_ar', { length: 100 }).notNull(),
  dateOfBirth: timestamp('date_of_birth'),
  gender: varchar('gender', { length: 15 }),
  nationality: uuid('country_id').references((): any => countries.id, {
    onDelete: 'restrict',
  }),
  positionId: uuid('position_id')
    .notNull()
    .references(() => positions.id, { onDelete: 'restrict' }),
  departmentId: uuid('department_id')
    .notNull()
    .references(() => departments.id, { onDelete: 'restrict' }),
  managerId: uuid('manager_id').references((): any => employees.id, {
    onDelete: 'restrict',
  }),
  isDeleted: boolean('is_deleted').default(false).notNull(),
})
