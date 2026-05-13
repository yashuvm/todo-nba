import mongoose, { Schema } from 'mongoose'


export enum Permission {
    GENERAL = "GENERAL"
}

export default interface ApiKeyDoc {
    key: string,
    version: number,
    permissions: Permission[],
    status: boolean
}

export const DOCUMENT_NAME = 'Apikey'
export const COLLECTION_NAME = 'apikeys'

const apiKeySchema = new Schema<ApiKeyDoc>({
    key: {
        type: String,
        required: true,
        unique: true,
        MaxLength: 1024,
        trim: true
    },
    version: {
        type: Number,
        required: true,
        min: 1,
        max: 100
    },
    permissions: {
        type: [{
            type: String,
            required: true,
            enum: Object.values(Permission)
        }],
        required: true
    },
    status: {
        type: Boolean,
        rquired: true,
        default: true
    }
},
    {
        timestamps: true,
        versionKey: false
    }
)


apiKeySchema.index({ key: 1, status: 1 })

export const ApiKeyModel = mongoose.model<ApiKeyDoc>(DOCUMENT_NAME, apiKeySchema, COLLECTION_NAME)