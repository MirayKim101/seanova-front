import type { CatalogCategory } from '#shared/models/catalog/catalog.model'
import type { CatalogCategoryDto } from '#shared/schemas/catalog/catalog.schema'

export const mapCatalogCategory = (
    dto: CatalogCategoryDto,
): CatalogCategory => {
    return {
        id: dto.ID,
        name: dto.NAME,
        picture: dto.PICTURE,
        depthLevel: dto.DEPTH_LEVEL,
        elementCount: dto.ELEMENT_CNT,
        children: dto.CHILD.map(mapCatalogCategory),
    }
}

export const mapCatalogCategories = (
    dto: CatalogCategoryDto[],
): CatalogCategory[] => {
    return dto.map(mapCatalogCategory)
}