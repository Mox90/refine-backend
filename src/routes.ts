import { Router } from 'express'
import authRoutes from './modules/auth/auth.routes'
import employeesRoutes from './modules/employees/employees.routes'

const router = Router()

//router.use('/auth', authRoutes)
router.use('/employees', employeesRoutes)

export default router
