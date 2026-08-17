import { z } from 'zod'

export const regionDtoSchema = z.object({
    ID: z.string(),
    NAME: z.string(),
    CODE: z.string(),
    DOMAIN: z.string(),
    DEFAULT: z.string(),
    IS_TOP: z.string(),
})

export type RegionDto = z.infer<
    typeof regionDtoSchema
>

export const regionGroupDtoSchema = z.object({
    letter: z.string(),
    cities: z.array(regionDtoSchema),
})

export type RegionGroupDto = z.infer<
    typeof regionGroupDtoSchema
>

export const regionsResponseSchema = z.object({
    status: z.literal('success'),
    data: z.array(regionGroupDtoSchema),
    errors: z.array(z.unknown()),
})

export type RegionsResponse = z.infer<
    typeof regionsResponseSchema
>