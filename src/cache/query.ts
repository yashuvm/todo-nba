import cache from './index'

export async function setJson(
    key: string,
    value: Record<string, unknown>,
    expireAt: any
) {
    const json = JSON.stringify(value.todos)
    const ttlMillis = expireAt?.getTime() - Date.now()
    if (expireAt) {
        return cache.set(key, json, { PX: ttlMillis })
    } else {
        return cache.set(key, json)
    }
}

export async function getJson(
    key: string,
) {
    const type = await cache.type(key)
    if (type !== 'string') return null
    const json = await cache.get(key)
    if (json) return JSON.parse(json)
    return null
}