import express, { Express, NextFunction, Request, Response } from 'express'
import { environment, port } from './config.js'
import cors from 'cors'
import userRoutes from './routes/userRoutes.js'
import todoRoutes from './routes/todoRoutes.js'
import './databases/index.js'
import cookieParser from "cookie-parser"
import { ApiError, ErrorType } from './core/ApiError.js'
import Logger from './core/Logger.js'
import { InternalServerError } from './core/CustomError.js'
import client from './cache/index'
client
const PORT = port ?? 8080
export const app: Express = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


app.use('/api/todo', todoRoutes)
app.use("/api/user", userRoutes)

//app.use(errorHandler)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    if (err instanceof ApiError) {
        ApiError.handle(err, res)

        if (err.type === ErrorType.INTERNAL) {
            Logger.error(
                `500 - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
            )
        } else {
            Logger.error(
                `500 - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`
            )
            Logger.error(err.stack)


            if (environment === 'development') {
                res.status(500).send({
                    message: err.message,
                    stack: err.stack
                })
            }

            ApiError.handle(new InternalServerError, res)
        }

    }
})

export default app;
