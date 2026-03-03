import { Router } from 'express'
import * as controller from './employees.controller'
import { authenticate } from '../../middleware/auth.middleware'

const router = Router()

// Protected routes
//router.use(authenticate)

router.post('/', controller.create)
router.get('/', controller.list)
router.get('/:id', controller.getById)
router.patch('/:id', controller.update)
router.delete('/:id', controller.remove)

export default router
