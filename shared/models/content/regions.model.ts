export interface Region {
    id: string
    name: string
    code: string
    domain: string
    isDefault: boolean
    isTop: boolean
}

export interface RegionGroup {
    letter: string
    cities: Region[]
}