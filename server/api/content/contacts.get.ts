import { getContacts } from '#server/services/content.service'

export default defineEventHandler((event) => {
    return getContacts(event)
})