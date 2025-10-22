import express from 'express'
import { AuthController } from '../controllers/AuthController'
import validate from '../middlewares/validate'
import { userLoginSchema, userRegisterSchema } from '../validators/authSchemas'

const router = express.Router()
const authController = new AuthController()

router.post(
   '/register', 
   validate(userRegisterSchema), 
   authController.register
)

router.post('/login', validate(userLoginSchema), authController.login)

router.get('/refresh', authController.refresh)

router.post('/logout', authController.logout)

export default router
