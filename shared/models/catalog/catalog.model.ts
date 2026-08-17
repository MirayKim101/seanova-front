export interface CatalogCategory {
    id: number
    name: string
    picture: string | null
    depthLevel: number
    elementCount: number
    children: CatalogCategory[]
}