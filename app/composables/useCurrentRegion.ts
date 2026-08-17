import type {
    Region,
    RegionGroup,
} from '#shared/models/content/regions.model'

const REGION_COOKIE_NAME = 'region'

export const useCurrentRegion = (
    regions: Ref<RegionGroup[] | null | undefined>,
) => {
    const regionCode = useCookie<string | null>(
        REGION_COOKIE_NAME,
        {
            default: () => null,
            sameSite: 'lax',
        },
    )

    const allRegions = computed<Region[]>(() => {
        return regions.value?.flatMap(
            group => group.cities,
        ) ?? []
    })

    const currentRegion = computed<Region | null>(() => {
        if (regionCode.value) {
            const selectedRegion = allRegions.value.find(
                region => region.code === regionCode.value,
            )

            if (selectedRegion) {
                return selectedRegion
            }
        }

        return allRegions.value.find(
            region => region.isDefault,
        ) ?? null
    })

    const setRegion = (region: Region): void => {
        regionCode.value = region.code
    }

    return {
        regionCode,
        currentRegion,
        setRegion,
    }
}