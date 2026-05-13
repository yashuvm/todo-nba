import mongoose from 'mongoose'
import { db } from '../config.js'
import Logger from '../core/Logger'

//const dbURI = `mongodb://localhost:27017/${db.name}`
const dbURI = `mongodb://${process.env.DB_HOST}:27017/${db.name}`


const options = {
    autoIndex: true,
    minPoolSize: db.minPoolSize ?? 5,
    maxPoolSize: db.maxPoolSize ?? 100,
    connectTimeoutMs: 10000,
    socketTimeoutMS: 45000
}


Logger.debug(dbURI)


function setRunValidators() {
    return { runValidators: true }
}

mongoose.set('strictQuery', true)


mongoose
    .plugin((schema: any) => {
        schema.pre("findOneAndUpdate", setRunValidators),
            schema.pre("updateMany", setRunValidators),
            schema.pre("updateOne", setRunValidators),
            schema.pre("update", setRunValidators)
    })
    .connect(dbURI, options)
    .then(() => {
        Logger.info("Mongoose connected done")
    })
    .catch(err => {
        Logger.info("Mongoose connection error")
        Logger.error(err)
    })

mongoose.connection.on('connected', () => {
    Logger.debug('Mongoose default connection open to ' + dbURI)
})

mongoose.connection.on('error', (err) => {
    Logger.error('Mongoose default connection error: ' + err)
})

mongoose.connection.on('disconnected', () => {
    Logger.warn('Mongoose default connection disconnected')
})

process.on('SIGINT', () => {
    mongoose.connection.close().finally(() => {
        Logger.info('Mongoose default connection disconnected through app termination')
        process.exit(0)
    })
});

export const connection = mongoose.connection