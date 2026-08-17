import type { H3Event } from 'h3'
import {
    FetchError,
    ofetch,
} from 'ofetch'
import {
    getAccessToken,
    refreshSession,
} from '#server/utils/auth'

const executeRequest = (
    event: H3Event,
    request: string,
): Promise<unknown> => {
    const config = useRuntimeConfig()
    const accessToken = getAccessToken(event)

    return ofetch(request, {
        baseURL: config.bitrixApiBaseUrl,
        headers: accessToken
            ? {
                Authorization: `Bearer ${accessToken}`,
            }
            : undefined,
    })
}

export const apiFetch = async (
    event: H3Event,
    request: string,
): Promise<unknown> => {
    try {
        return await executeRequest(event, request)
    } catch (error: unknown) {
        if (
            !(error instanceof FetchError)
            || error.statusCode !== 401
        ) {
            throw error
        }

        const tokens = await refreshSession(event)
        const config = useRuntimeConfig()

        return ofetch(request, {
            baseURL: config.bitrixApiBaseUrl,
            headers: {
                Authorization: `Bearer ${tokens.accessToken}`,
            },
        })
    }
}