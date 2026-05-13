import mongoose, { Model, Schema } from 'mongoose';


export interface Todo extends mongoose.Document {
    user: mongoose.Types.ObjectId,
    title: string,
    description: string,
    status: 'not-started' | 'in-progress' | 'completed'
}

export const DOCUMENT_NAME = 'Todo'
export const COLLECTION_NAME = 'todos'


export enum Status {
    NOT_STARTED = 'not-started',
    IN_PROGRESS = 'in-progress',
    COMPLETED = 'completed'
}

const todoSchema = new Schema<Todo>({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },
    title: {
        type: String,
        required: true,

    },
    description: {
        type: String,
        required: true
    },
    status: {
        type: String,
        required: true,
        default: Status.NOT_STARTED,
        enum: Object.values(Status)
    }
})


const Todo: Model<Todo> = mongoose.model<Todo>(DOCUMENT_NAME, todoSchema, COLLECTION_NAME);

export default Todo;