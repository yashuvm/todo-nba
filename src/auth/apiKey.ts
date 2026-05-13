import validateRequest, { ValidationSource } from '../helpers/validators'
import express, { Router, Request, Response, NextFunction } from 'express'
import { ApiKeySchema } from './schema'
import { Header } from './utils'
import { ForbiddenError } from '../core/CustomError'
import { findByKey } from '../controllers/apiKeyContoller'
import { PublicRequest } from '../types/app-request1'

const router: Router = express.Router()

// export default router.use(validateRequest(ApiKeySchema, ValidationSource.HEADER),

//     async (req: PublicRequest, res: Response, next: NextFunction) => {
//         try {
//             const key = req.headers[Header.API_KEY]?.toString()

//             if (!key) throw new ForbiddenError()

//             const apiKey = await findByKey(key)
//             if (!apiKey) throw new ForbiddenError()
//             req.apiKey = apiKey
//             return next()
//         } catch (err) {
//             console.log("ERROR", err)
//             next()
//         }

//     }

// )
const apiKey = async (
    req: PublicRequest,
    res: Response,
    next: NextFunction
) => {
    try {
        const key = req.headers[Header.API_KEY]?.toString()

        if (!key) {
            return next(new ForbiddenError())
        }

        const apiKey = await findByKey(key)

        if (!apiKey) {
            return next(new ForbiddenError())
        }

        req.apiKey = apiKey
        next()
    } catch (error) {
        next(error)
    }
}

export default apiKey