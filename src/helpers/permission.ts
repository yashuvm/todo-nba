import { RequestHandler } from 'express';
import { Permission } from '../models/apikeyModel'
import { PublicRequest } from '../types/app-request1'
import { ForbiddenError } from '../core/CustomError';
function permission(permission: Permission): RequestHandler {
    return (req: PublicRequest, res, next) => {
        try {
            if (!req.apiKey?.permissions) {
                return next(new ForbiddenError("Permission denied"))
            }
            const exists = req.apiKey.permissions.includes(permission as Permission)
            if (!exists) {
                return next(new ForbiddenError("Permission denied"))
            }

            next()
        } catch (err) {
            next(err)
        }
    }
}

export default permission