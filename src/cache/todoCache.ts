import { Todo } from '../models/todoModel'
import { getUserTodoKey } from './keys'
import { caching } from '../config'
import { setJson, getJson } from './query'
import cache from './index'
async function saveUserTodos(userId: string, todos: Todo[]) {
    const key = getUserTodoKey(userId)
    return setJson(key, { todos }, new Date(Date.now() + Number(caching.contentCacheDuration)))
}

async function fetchUserTodos(userId: string,) {
    const key = getUserTodoKey(userId)
    return getJson(key)
}

async function invalidateUserTodos(userId: string) {
    const key = getUserTodoKey(userId)
    await cache.del(key)
}

export default {
    saveUserTodos,
    fetchUserTodos,
    invalidateUserTodos
}