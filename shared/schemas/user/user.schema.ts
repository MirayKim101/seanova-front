import { z } from 'zod'

export const userDtoSchema = z.object({
    ID: z.number(),
    NAME: z.string(),
    LAST_NAME: z.string(),
    SECOND_NAME: z.string(),
    EMAIL: z.string(),
    PERSONAL_PHONE: z.string(),
    HAS_ORDER: z.boolean(),
})

export type UserDto = z.infer<typeof userDtoSchema>

export const userSuccessResponseSchema = z.object({
    status: z.literal('success'),
    data: userDtoSchema,
    errors: z.array(z.unknown()),
})

export type UserSuccessResponse = z.infer<
    typeof userSuccessResponseSchema
>