import { UserDoc } from '../models/userModel'
import { keyStoreModel } from '../models/KeyStoreModel'

async function create(client: UserDoc, primaryKey: string, secondaryKey: string) {
    try {
        const keys = await keyStoreModel.create({
            client,
            primaryKey,
            secondaryKey
        })
        return keys
    } catch (err) {
        console.log(err)
    }
}

export { create }