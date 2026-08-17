import { z } from 'zod'

export const contactsDtoSchema = z.object({
    MAIN_PHONE: z.string(),
    SALE_OFFICE_PHONE: z.string(),
    MAIN_EMAIL: z.string(),
    WORK_TIME: z.string(),
    LINK_VK: z.string(),
    LINK_YOUTUBE: z.string(),
    ADDRESS: z.string(),
})

export type ContactsDto = z.infer<
    typeof contactsDtoSchema
>

export const contactsResponseSchema = z.object({
    status: z.literal('success'),
    data: contactsDtoSchema,
    errors: z.array(z.unknown()),
})

export type ContactsResponse = z.infer<
    typeof contactsResponseSchema
>