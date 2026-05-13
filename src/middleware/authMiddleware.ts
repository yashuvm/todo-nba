import jwt from 'jsonwebtoken';
import asyncHandler from 'express-async-handler';
import User from '../models/userModel.js';
import type { NextFunction, Request, Response, RequestHandler } from 'express';
import type { ProtectedRequest } from '../types/app-request.js';

const protect: RequestHandler = asyncHandler(
    async (req: ProtectedRequest, res: Response, next: NextFunction) => {
    let token;

    token = req.headers.authorization && req.headers.authorization.startsWith('Bearer') ? req.headers.authorization.split(' ')[1] : null;

    if (token) {
        try {
            const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string }

            req.user = await User.findById(decoded.userId).select("-password")

            next()

        } catch (err) {
            console.error(err);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }


    } else {
        res.status(401);
        throw new Error('Not authorized, no token');
    }

});

export { protect }