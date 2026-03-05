import { Router } from 'express'
import * as controller from './employees.controller'
import { authenticate } from '../../middleware/auth.middleware'
import { authorizeRoles } from '../../middleware/rbac.middle'
import { departmentScope } from '../../middleware/scope.middleware'

const router = Router()

// Protected routes
router.use(authenticate)

router.post(
  '/',
  authorizeRoles('admin', 'hr'),
  departmentScope,
  controller.create,
)
router.get(
  '/',
  authorizeRoles('admin', 'hr', 'manager'),
  departmentScope,
  controller.list,
)
router.get(
  '/:id',
  authorizeRoles('admin', 'hr', 'manager', 'employee'),
  controller.getById,
)
router.patch(
  '/:id',
  authorizeRoles('admin', 'hr', 'manager'),
  controller.update,
)
router.delete('/:id', authorizeRoles('admin', 'hr'), controller.remove)

export default router
