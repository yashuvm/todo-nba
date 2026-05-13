import { Request, Response, NextFunction } from 'express'
import { z, ZodError } from 'zod'
import { BadRequestError } from '../core/CustomError'

export enum ValidationSource {
    BODY = 'body',
    QUERY = 'query',
    HEADER = 'headers',
    PARAM = 'params'

}
const validateRequest = (schema: z.ZodTypeAny, source: ValidationSource = ValidationSource.BODY) => {

    return (req: Request, res: Response, next: NextFunction) => {
        console.log(req[source])
        try {
            const data = schema.parse(req[source])
            Object.assign(req[source], data)
            next()
        } catch (err) {
            console.log(err)
            if (err instanceof ZodError) {
                const message = err.errors.map((e: any) => e.message).join(',')
                return next(new BadRequestError(message))
            }
            next(err)
        }
    }
}

export default validateRequest