import type { H3Event } from 'h3'
import type { CatalogCategory } from '#shared/models/catalog/catalog.model'
import { mapCatalogCategories } from '#shared/models/catalog/catalog.mapper'
import { catalogMenuResponseSchema } from '#shared/schemas/catalog/catalog.schema'
import { apiFetch } from '#server/utils/api'

export const getCatalogMenu = async (
    event: H3Event,
): Promise<CatalogCategory[]> => {
    const response = await apiFetch(
        event,
        '/api/catalog/menu',
    )

    const parsed = catalogMenuResponseSchema.parse(response)

    return mapCatalogCategories(parsed.data)
}