import { z } from 'zod'

export const catalogCategoryDtoSchema = z.object({
    ID: z.number(),
    NAME: z.string(),
    PICTURE: z.string().nullable(),
    DEPTH_LEVEL: z.number(),
    ELEMENT_CNT: z.number(),

    get CHILD() {
        return z.array(catalogCategoryDtoSchema)
    },
})

export type CatalogCategoryDto = z.infer<
    typeof catalogCategoryDtoSchema
>

export const catalogMenuResponseSchema = z.object({
    status: z.literal('success'),
    data: z.array(catalogCategoryDtoSchema),
    errors: z.array(z.unknown()),
})

export type CatalogMenuResponse = z.infer<
    typeof catalogMenuResponseSchema
>