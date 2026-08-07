import express,{Router} from 'express'
import { createUser, getAllUsers, getUserById } from '../controllers/user.controller.js'
import { validate } from '../middleware/validate.js'
import { createUserSchema } from '../dtos/user.dto.js'
const userRouter:Router = express.Router()

userRouter.post('/create',validate(createUserSchema), createUser)
userRouter.get('/all',getAllUsers)
userRouter.get('/findById/:id',getUserById)

export default userRouter;

