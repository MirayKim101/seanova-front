import type { H3Event } from 'h3'
import type { User } from '#shared/models/user/user.model'
import { mapUser } from '#shared/models/user/user.mapper'
import { userSuccessResponseSchema } from '#shared/schemas/user/user.schema'
import { apiFetch } from '#server/utils/api'

export const getCurrentUser = async (
    event: H3Event,
): Promise<User> => {
    const response = await apiFetch(
        event,
        '/api/user/me',
    )

    const parsed = userSuccessResponseSchema.parse(response)

    return mapUser(parsed.data)
}