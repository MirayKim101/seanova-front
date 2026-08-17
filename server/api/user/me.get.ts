import { getCurrentUser } from '#server/services/user.service'

export default defineEventHandler((event) => {
    return getCurrentUser(event)
})