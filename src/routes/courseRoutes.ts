import { Router } from 'express'
import { ADMIN_AND_TEACHER } from '../constants/roles'
import { CourseController } from '../controllers/CourseController'
import { requireRoles } from '../middlewares/requireRoles'
import validate from '../middlewares/validate'
import verifyToken from '../middlewares/verifyToken'
import { createCourseSchema } from '../validators/courseSchemas'

const router = Router()
const controller = new CourseController()

router.post(
   '/create',
   verifyToken,
   requireRoles(ADMIN_AND_TEACHER),
   validate(createCourseSchema),
   controller.create
)

router.get(
   '/',
   verifyToken,
   controller.getAll
)

router.get(
   '/:id',
   verifyToken,
   requireRoles(ADMIN_AND_TEACHER),
   controller.getById
)

router.put(
   '/:id',
   verifyToken,
   requireRoles(ADMIN_AND_TEACHER),
   validate(createCourseSchema),
   controller.update
)

router.delete(
   '/:id',
   verifyToken,
   requireRoles(ADMIN_AND_TEACHER),
   controller.delete
)

export default router