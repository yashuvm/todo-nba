import asyncHandler from 'express-async-handler'
import User from '../models/userModel.js'
import generateToken from '../utils/generateToken.js'
import type { Response, RequestHandler } from 'express'
import type { ProtectedRequest } from '../types/app-request.js'
import { BadRequestError } from '../core/CustomError.js'
import { userLoginSchema } from '../routes/userSchema.js'
import crypto from 'crypto'
import { create } from '../controllers/keyStoreController.js'
import { createTokens } from '../auth/utils.js'
import { environment } from '../config.js'

const registerUser: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    const { name, email, password } = req.body



    const userExists = await User.findOne({ email })

    if (userExists) {
        res.status(400)
        throw new Error("User already exists")



    }




    const user = await User.create({
        name: name,
        email: email,
        password: password
    })


    if (user) {
        generateToken(res, user._id)
        res.status(201)
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email,
            isAdmin: false
        })
    } else {
        throw new Error("Invalid User Credentials")
    }

})

const loginUser: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    const { email, password } = req.body

    const data = userLoginSchema.safeParse({ email, password })

    if (!data.success) {
        throw new BadRequestError("Invalid User Crendentials")
    }
    console.log("A")
    const user = await User.findOne({ email: email })

    if (user && (await user.matchPassword(password))) {
        //generateToken(res, user._id)
        const accessTokenKey = crypto.randomBytes(64).toString("hex")
        const refreshTokenKey = crypto.randomBytes(64).toString("hex")
        await create(user, accessTokenKey, refreshTokenKey)
        const tokens = await createTokens(user, accessTokenKey, refreshTokenKey)

        res.cookie("accessToken", tokens.accessToken, {
            httpOnly: true,
            secure: environment === 'production',
            sameSite: "strict",
            maxAge: 24 * 60 * 60 * 1000 //ms
        })
        res.cookie("refreshToken", tokens.refreshToken, {
            httpOnly: true,
            secure: environment === 'production',
            sameSite: "strict",
            maxAge: 30 * 24 * 60 * 60 * 1000 //ms
        })
        res.json({
            _id: user._id,
            name: user.name,
            email: user.email
        })
    } else {
        console.log("A")
        throw new BadRequestError('Invalid email or password')
    }


})

// const resetPassword = asyncHandler(async (req: ProtectedRequest, res: Response) => {
//   const hashedToken = crypto
//     .createHash("sha256")
//     .update(req.params.resetToken)
//     .digest("hex")

//   const user = await User.findOne({
//     passwordResetToken: hashedToken,
//     passwordResetExpires: { $gt: Date.now() },
//   })

//   if (!user) {
//     res.status(400).json({
//       status: "fail",
//       message: "Token is invalid or has expired",
//     })
//   }

//   user.password = req.body.password
//   user.passwordResetToken = undefined
//   user.passwordResetExpires = undefined
//   user.save()

//   generateToken(res, user._id)

//   res.json({
//     _id: user._id,
//     name: user.name,
//     email: user.email,
//     isAdmin: user.isAdmin,
//   })
// })

const logoutUser: RequestHandler = asyncHandler(async (req: ProtectedRequest, res: Response) => {
    res.cookie("jwt", "", {
        httpOnly: true,
        expires: new Date(0),
    })
    res.status(200).json({
        message: "Logged Out Successfully",
    })
})


// const forgotPassword = asyncHandler(async (req: ProtectedRequest, res: Response) => {
//   const { email } = req.body

//   const user = await User.findOne({ email })

//   if (!user) {
//     res.status(404)
//     throw new Error("User Not Found")
//   }

//   const resetToken = user.createPasswordResetToken()
//   user.save()

//   const resetUrl = `${req.protocol}://localhost:3000/reset-password/${resetToken}`

//   const message = `Forgot Password? Click on this this link to reset your Password: ${resetUrl}`

//   try {
//     await sendEmail({
//       email: user.email,
//       subject: "Your Password reset token. (valid for 10mins)",
//       message,
//     })

//     res.status(200).json({
//       message: "Token Sent to email!",
//     })
//   } catch (error) {
//     user.passwordResetToken = undefined
//     user.passwordResetExpires = undefined
//     user.save()
//     console.log(error)

//     res.status(500).json({
//       status: "error",
//       message:
//         "There was an error in sending the email. Please Try again later",
//     })
//   }
// })



export { registerUser, loginUser, logoutUser }