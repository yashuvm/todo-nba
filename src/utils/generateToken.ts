import jwt from 'jsonwebtoken'
import type mongoose from 'mongoose'
import type { Response } from 'express'

const generateToken = (res: Response, userId: mongoose.Types.ObjectId) => {
    console.log("Generating token for userId:", process.env.JWT_SECRET)
    const token = jwt.sign({ userId }, process.env.JWT_SECRET as string, {
        expiresIn: '30000d'
    })
    res.cookie("jwt", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV !== "development",
        sameSite: "strict",
        maxAge: 30 * 24 * 60 * 60 * 1000, 
    })
}


export default generateToken;