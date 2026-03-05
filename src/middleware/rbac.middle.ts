import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/AppError'

type Role = 'admin' | 'hr' | 'manager' | 'employee'

export const authorizeRoles =
  (...allowedRoles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      throw new AppError('Unauthorized', 401)
    }

    if (!allowedRoles.includes(req.user.role as Role)) {
      throw new AppError('Forbidden', 403)
    }

    next()
  }
