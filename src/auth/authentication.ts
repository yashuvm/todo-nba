// import express, { NextFunction, Request, Response, Router } from 'express'
// import validateRequest, { ValidationSource } from '../helpers/validators'
// import { ApiKeySchema } from './schema'
// import { getAccessToken } from './utils'
// import { ProtectedRequest } from '../types/app-request1'
// import { validate } from '../core/JWT'
// import { tokenInfo } from '../config'
// import { validateTokenData } from './utils'
// import User from '../models/userModel'
// import { keyStoreModel } from '../models/KeyStoreModel'
// import { BadRequestError, AccessTokenError } from '../core/CustomError'
// import { Types } from 'mongoose'

// import asyncHandler from '../helpers/asyncHandler'
// const router: Router = express.Router()


// export default router.use(

//     validateRequest(ApiKeySchema, ValidationSource.HEADER),
//     asyncHandler(
//         async (req: ProtectedRequest, res: Response, next: NextFunction) => {
//             req.accessToken = getAccessToken(req.headers.authorization)
//             try {
//                 const payload = await validate(req.accessToken, tokenInfo.secret)

//                 validateTokenData(payload)

//                 const user = await User.findById(new Types.ObjectId(payload.sub))

//                 if (!user) throw new BadRequestError('User does not exist')
//                 req.user = user

//                 const keyStore = await keyStoreModel.findOne({
//                     client: req.user,
//                     primaryKey: payload.prm,
//                     status: true
//                 })

//                 if (!keyStore) throw new AccessTokenError("Invalid access token")
//                 req.keystore = keyStore

//                 next()


//             } catch (err) {
//                 throw new AccessTokenError("token expired")
//             }
//         }
//     )
// )