import bcrypt from 'bcrypt'
import { db } from '../../db'
import { users } from '../../db/schema'
import { eq } from 'drizzle-orm'
import { AppError } from '../../utils/AppError'
import { generateToken } from './jwt'

const MAX_ATTEMPTS = 5
const LOCK_TIME_MINUTES = 15

export const login = async (username: string, password: string) => {
  const user = await db.query.users.findFirst({
    where: eq(users.username, username),
  })

  if (!user) {
    throw new AppError('Invalid credentials', 401)
  }

  if (!user.isActive) {
    throw new AppError('Account disabled', 403)
  }

  // Check lock
  if (user.lockedUntil && new Date() < user.lockedUntil) {
    throw new AppError('Account locked. Try later.', 403)
  }

  if (user.authProvider === 'local') {
    if (!user.passwordHash) {
      throw new AppError('Invalid user configuration', 500)
    }

    const validPassword = await bcrypt.compare(password, user.passwordHash)

    if (!validPassword) {
      await handleFailedLogin(user)
      throw new AppError('Invalid credentials', 401)
    }
  }

  // Reset attempts
  await db
    .update(users)
    .set({
      failedLoginAttempts: 0,
      lockedUntil: null,
      lastLoginAt: new Date(),
    })
    .where(eq(users.id, user.id))

  const token = generateToken({
    id: user.id,
    role: user.role,
    employeeId: user.employeeId,
  })

  return { token }
}

const handleFailedLogin = async (user: any) => {
  const attempts = (user.failedLoginAttempts ?? 0) + 1

  const updateData: any = {
    failedLoginAttempts: attempts,
  }

  if (attempts >= MAX_ATTEMPTS) {
    updateData.lockedUntil = new Date(
      Date.now() + LOCK_TIME_MINUTES * 60 * 1000,
    )
  }

  await db.update(users).set(updateData).where(eq(users.id, user.id))
}
