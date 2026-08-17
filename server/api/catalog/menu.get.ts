import { getCatalogMenu } from '#server/services/catalog.service'

export default defineEventHandler((event) => {
    return getCatalogMenu(event)
})