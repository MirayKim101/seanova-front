import type { RegionGroup } from '#shared/models/content/regions.model'
import { asyncDataKeys } from '~/utils/keys/async-data.keys'

export const useRegions = () => {
    return useFetch<RegionGroup[]>(
        '/api/content/regions',
        {
            key: asyncDataKeys.content.regions,
        },
    )
}