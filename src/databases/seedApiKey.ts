import mongoose from 'mongoose'
import { ApiKeyModel } from '../models/apikeyModel'
import crypto from 'crypto'
import { db } from '../config'
import { Permission } from '../models/apikeyModel'

const MONGO_URI = process.env.MONGO_URI || `mongodb://localhost:27017/${db.name}`

function generateApiKey(): string {
    return crypto.randomBytes(32).toString('hex')
}

async function seedApiKey() {
    try {
        await mongoose.connect(MONGO_URI)

        const existingKey = await ApiKeyModel.findOne({
            version: 1,
        })

        if (existingKey) {
            console.log('Sample API key already exists')
            console.log(existingKey.key)
            return existingKey
        }

        const generatedKey = crypto.randomBytes(32).toString('hex')

        const apiKey = await ApiKeyModel.create({
            key: generatedKey,
            version: 1,
            permissions: [Permission.GENERAL],
            status: true,
        })

        console.log('API Key Seeded Successfully')
        console.log('Generated API Key:', apiKey.key)

        return apiKey
    } catch (error) {
        console.error('Error seeding API key:', error)
    } finally {
        await mongoose.disconnect()
    }
}

seedApiKey()