import type {
    RegionDto,
    RegionGroupDto,
} from '#shared/schemas/content/regions.schema'

import type {
    Region,
    RegionGroup,
} from '#shared/models/content/regions.model'

const mapBooleanFlag = (
    value: string,
): boolean => {
    return value === '1'
}

export const mapRegionDtoToRegion = (
    dto: RegionDto,
): Region => {
    return {
        id: dto.ID,
        name: dto.NAME,
        code: dto.CODE,
        domain: dto.DOMAIN,
        isDefault: mapBooleanFlag(dto.DEFAULT),
        isTop: mapBooleanFlag(dto.IS_TOP),
    }
}

export const mapRegionGroupDtoToRegionGroup = (
    dto: RegionGroupDto,
): RegionGroup => {
    return {
        letter: dto.letter,
        cities: dto.cities.map(mapRegionDtoToRegion),
    }
}

export const mapRegionGroupsDtoToRegionGroups = (
    dto: RegionGroupDto[],
): RegionGroup[] => {
    return dto.map(mapRegionGroupDtoToRegionGroup)
}