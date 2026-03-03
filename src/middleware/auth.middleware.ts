import { Request, Response, NextFunction } from 'express'
import { verifyToken } from '../modules/auth/jwt'
import { AppError } from '../utils/AppError'

export const authenticate = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('Unauthorized', 401)
  }

  const token = authHeader.split(' ')[1]

  const decoded = verifyToken(token) as any

  req.user = decoded

  next()
}
