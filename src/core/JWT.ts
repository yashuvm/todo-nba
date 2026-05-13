import { BadTokenError, InternalServerError, TokenExpiredError } from "./CustomError"
import { sign, SignOptions, decode, verify } from 'jsonwebtoken'

export class JwtPayload {
    aud: string
    sub: string
    iss: string
    iat: number
    exp: number
    prm: string

    constructor(
        issuer: string,
        audience: string,
        subject: string,
        param: string,
        validity: number
    ) {
        this.iss = issuer,
            this.aud = audience
        this.sub = subject
        this.prm = param
        this.iat = Math.floor(Date.now())
        this.exp = this.iat + validity
    }
}

function encode(paylod: JwtPayload, secret: string): Promise<string> {
    if (!secret) throw new InternalServerError("Token generation failed")
    const options: SignOptions = { algorithm: "HS256" }
    try {
        return new Promise((resolve, reject) => {
            sign({ ...paylod }, secret, options, ((err, token) => {
                if (err) return reject(new InternalServerError("Token generation failed"))
                resolve(token as string)
            }))
        })
    } catch (err) {
        throw new InternalServerError("Token generation failed: " + err)
    }

}

async function decodeToken(token: string): Promise<JwtPayload> {
    if (!token) throw new InternalServerError("Token decoding failure")

    try {
        const decoded = decode(token)
        if (!decode || typeof decoded === "string") throw new BadTokenError()
        return decoded as JwtPayload
    } catch (err) {
        throw new BadTokenError("Token decoding failure: " + err)
    }
}

async function validate(token: string, secret: string): Promise<JwtPayload> {
    if (!token) throw new InternalServerError("Token validation failure")
    const options: SignOptions = { algorithm: "HS256" }
    try {
        return new Promise((resolve, reject) => {
            verify(token, secret, (err, decode) => {
                if (err) {
                    if (err?.name === 'TokenExpiredError') {
                        return reject(new TokenExpiredError(""))
                    }

                    return reject(new BadTokenError())
                }
                resolve(decode as JwtPayload)
            })
        })
    } catch (err) {
        throw new InternalServerError("Token generation failed: " + err)
    }
}

export {
    encode,
    decodeToken,
    validate
}