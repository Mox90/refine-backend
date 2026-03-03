import { z } from 'zod/v4'

export const createEmployeeSchema = z.object({
  employeeNumber: z.string().min(1),
  firstName: z.string().min(1),
  secondName: z.string().min(1),
  thirdName: z.string().min(1),
  familyName: z.string().min(1),
  firstNameAr: z.string().min(1),
  secondNameAr: z.string().min(1),
  thirdNameAr: z.string().min(1),
  familyNameAr: z.string().min(1),
  positionId: z.uuid(),
  departmentId: z.uuid(),
  managerId: z.uuid().optional().nullable(),
})

export const updateEmployeeSchema = createEmployeeSchema.partial()

export const listEmployeeQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(100).default(10),
  search: z.string().optional(),
  departmentId: z.uuid().optional(),
  status: z.string().optional(),
})
