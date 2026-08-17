import { refresh } from '#server/services/auth.service'
import {
    getRefreshToken,
    setAuthCookies,
} from '#server/utils/auth'

export default defineEventHandler(async (event) => {
    const refreshToken = getRefreshToken(event)

    if (!refreshToken) {
        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    const response = await refresh({
        refreshToken,
    })

    if (response.status === 'error') {
        throw createError({
            statusCode: 401,
            statusMessage: 'Session expired',
        })
    }

    setAuthCookies(event, response.data)

    return {
        success: true,
    }
})