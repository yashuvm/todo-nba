import { createClient, RedisClientType } from 'redis'
import { redis } from '../config'
import Logger from '../core/Logger'


const redisURL = `redis://default:${redis.password}@${redis.host}:${redis.port}`

const client: RedisClientType = createClient({
    url: redisURL
})

client.on("connect", () => console.info("Cache is connected"))
client.on("ready", () => console.log("Cache is ready"))
client.on("end", () => console.log("Cache is disconencted"))
client.on("reconnecting", () => console.log("Cache is reconnecting"))
client.on("error", (err) => console.log("error", err))


async function connect() {
    try {
        await client.connect()

    } catch (err) {
        console.log("redis connection failed" + err)
        setTimeout(() => {
            connect()
        }, 5000)
    }


}
connect()
// process.on("SIGINT", () => {

// })
export default client