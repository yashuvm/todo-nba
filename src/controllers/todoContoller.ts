import asyncHandler from 'express-async-handler'
import Todo from '../models/todoModel.js'
import type { ProtectedRequest } from '../types/app-request.js'
import type { Response, RequestHandler } from 'express'
import todoCache from '../cache/todoCache.js'

const createTodo: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    try {
        const { title, description, } = req.body
        req.user = '69f9d4914380e515f1a75a4f'
        if (!title || !description) {
            res.status(400)
            throw new Error("Please fill all the fields")
        }

        await Todo.create({ user: req.user, title, description })
        res.status(201).json("ok")
    } catch (err) {
        res.send(err)
        console.log("a", err)
    }
})

const getTodos: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    try {
        req.user = '69f9d4914380e515f1a75a4f'
        //check todo in our cache or not 
        let todo = await todoCache.fetchUserTodos(req.user.toString())
        console.log(todo)
        if (!todo) {
            todo = await Todo.find({ user: req.user })
            console.log(todo, "aaa")
            res.json(todo)
        }
        //save to cache 
        await todoCache.saveUserTodos(req.user.toString(), todo)
        res.json(todo)
    } catch (err) {
        console.log(err)
    }


});


const editTodo: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    const { title, description, status } = req.body

    const user = req.user

    if (!title || !description || !status) {
        res.status(400)
        throw new Error("Title, Description, and Status are required")
    }

    const todo = await Todo.findById(req.params.id)

    // console.log(todo.user.toString() !== user._id.toString())

    if (todo?.user.toString() !== user._id.toString()) {
        res.status(401)
        throw new Error("Not authorized to edit this todo")
    }

    if (!todo) {
        res.status(404)
        throw new Error("Todo not found")
    }

    todo.title = title
    todo.description = description
    todo.status = status

    const updatedTodo = await todo.save()

    res.json(updatedTodo)
})




const deleteTodo: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    const todo = await Todo.findById(req.params.id)

    if (todo) {
        await Todo.findByIdAndDelete(req.params.id)
        res.json({ message: "Todo removed" })
    }
    res.status(404)
    throw new Error("Todo not found")
})



export { createTodo, getTodos, deleteTodo, editTodo }