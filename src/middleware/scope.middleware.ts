import { Request, Response, NextFunction } from 'express'
import { AppError } from '../utils/AppError'

export const departmentScope = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  if (!req.user) throw new AppError('Unauthorized', 401)

  const { role, departmentId } = req.user

  if (role === 'admin' || role === 'hr') return next()

  if (role === 'manager') {
    req.query.departmentId = departmentId ?? undefined
    return next()
  }

  if (role === 'employee') {
    req.query.employeeId = req.user.id
    return next()
  }

  throw new AppError('Forbidden', 403)
}
