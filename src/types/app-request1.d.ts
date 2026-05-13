import { Request } from 'express'
import ApiKeyDoc from '../models/apikeyModel'
import UserDoc from '../models/userModel'
import KeyStoreDoc from '../models/KeyStoreModel'

declare interface PublicRequest extends Request {
    apiKey?: ApiKeyDoc
}


declare interface ProtectedRequest extends Request {
    user: UserDoc,
    accessToken: string,
    keystore: KeyStoreDoc,
}