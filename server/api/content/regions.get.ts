import { getRegions } from '#server/services/content.service'

export default defineEventHandler((event) => {
    return getRegions(event)
})