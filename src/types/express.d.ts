import { Request } from 'express'
import { roleEnum } from '../db/schema'

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string
        role: (typeof roleEnum.enumValues)[number]
        employeeId?: string | null
        departmentId?: string | null
      }
    }
  }
}
