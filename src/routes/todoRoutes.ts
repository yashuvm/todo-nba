import express, { Router } from 'express'
const router: Router = express.Router()
import { protect } from '../middleware/authMiddleware.js'
import { createTodo, getTodos, editTodo, deleteTodo } from '../controllers/todoContoller.js'
import apiKey from '../auth/apiKey.js'
import permission from '../helpers/permission.js'
import { Permission } from '../models/apikeyModel.js'

// router.use(apiKey)
// router.use(permission(Permission.GENERAL))
//router.route("/").post(protect, createTodo).get(getTodos)
router.route("/").post(createTodo).get(getTodos)
router.route('/:id').put(editTodo).delete(deleteTodo)



export default router


