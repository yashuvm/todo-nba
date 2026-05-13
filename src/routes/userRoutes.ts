import express, { Router } from 'express';
const router: Router = express.Router()
import { registerUser, loginUser, logoutUser } from '../controllers/userController.js'
import validateRequest, { ValidationSource } from '../helpers/validators';
import { userLoginSchema } from './userSchema'


router.route('/register').post(registerUser)
router.route('/login').post(validateRequest(userLoginSchema, ValidationSource.BODY), loginUser)
router.route("/logout").get(logoutUser)

export default router;