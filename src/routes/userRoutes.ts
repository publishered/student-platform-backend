import express from 'express'
import { ADMIN_ONLY } from '../constants/roles'
import { UserController } from '../controllers/UserController'
import { requireRoles } from '../middlewares/requireRoles'
import verifyToken from '../middlewares/verifyToken'

const router = express.Router()
const controller = new UserController()

router.get(
  '/search',
  verifyToken,
  requireRoles(ADMIN_ONLY),
  controller.searchUsers
)

router.patch(
  '/:id/approve',
  verifyToken,
  requireRoles(ADMIN_ONLY),
  controller.approveTeacher
)

router.get(
   '/pending-teachers',
   verifyToken,
   requireRoles(ADMIN_ONLY),
   controller.getPendingTeachers
)

router.get(
   '/me', 
   verifyToken, 
   controller.getMe
)

router.delete(
   '/:id', 
   verifyToken,
   requireRoles(ADMIN_ONLY),
   controller.deleteUser
)

router.patch(
   '/names', 
   verifyToken,
   controller.updateNames
)

export default router
