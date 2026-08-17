import type { CatalogCategory } from '#shared/models/catalog/catalog.model'
import { asyncDataKeys } from '~/utils/keys/async-data.keys'

export const useCatalogMenu = () => {
    return useFetch<CatalogCategory[]>(
        '/api/catalog/menu',
        {
            key: asyncDataKeys.catalog.menu,
        },
    )
}