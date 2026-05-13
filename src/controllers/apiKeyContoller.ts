import ApiKeyDoc, { ApiKeyModel } from '../models/apikeyModel'

async function findByKey(key: string): Promise<ApiKeyDoc | null> {
    return ApiKeyModel.findOne({ key: key, status: true })
}

export { findByKey }