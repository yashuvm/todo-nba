import { encode, JwtPayload } from '../core/JWT'
import { UserDoc } from '../models/userModel'
import { tokenInfo } from '../config'
import { BadRequestError, InternalServerError } from '../core/CustomError'
import { Types } from 'mongoose'

export enum Header {
    API_KEY = 'x-api-key'
}

export async function createTokens(user: UserDoc, accessTokenKey: string, refreshTokenKey: string) {
    const accessToken = await encode(
        new JwtPayload(
            tokenInfo.issuer,
            tokenInfo.audience,
            user._id.toString(),
            accessTokenKey,
            tokenInfo.accessTokenValidity
        ),
        tokenInfo.secret
    )

    if (!accessToken) throw new InternalServerError()


    const refreshToken = await encode(
        new JwtPayload(
            tokenInfo.issuer,
            tokenInfo.audience,
            user._id.toString(),
            refreshTokenKey,
            tokenInfo.refreshTokenValidity
        ),
        tokenInfo.secret
    )

    if (!refreshToken) throw new InternalServerError()
    return {
        accessToken, refreshToken
    }
}

export const getAccessToken = (authorization?: string) => {
    if (!authorization) throw new BadRequestError("Invalid Authorization")

    if (authorization.startsWith('Bearer')) throw new BadRequestError("Invalid Authorization")

    return authorization.split(" ")[1]
}

export const validateTokenData = (payload: JwtPayload): boolean => {
    if (
        !payload ||
        !payload.iss ||
        !payload.aud ||
        !payload.sub ||
        payload.iss !== tokenInfo.issuer ||
        payload.aud !== tokenInfo.audience ||
        !Types.ObjectId.isValid(payload.sub)

    ) {
        throw new BadRequestError("Invalid access token")
    }
    return true
}