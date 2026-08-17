import type { H3Event } from 'h3'
import type { AuthTokens } from '#shared/schemas/auth/auth.schema'
import { getRefreshedTokens } from '#server/utils/refresh'

const ACCESS_TOKEN_MAX_AGE = 30 * 60
const REFRESH_TOKEN_MAX_AGE = 30 * 24 * 60 * 60

export const setAuthCookies = (
    event: H3Event,
    tokens: AuthTokens,
): void => {
    setCookie(event, 'access_token', tokens.accessToken, {
        httpOnly: true,
        secure: !import.meta.dev,
        sameSite: 'lax',
        path: '/',
        maxAge: ACCESS_TOKEN_MAX_AGE,
    })

    setCookie(event, 'refresh_token', tokens.refreshToken, {
        httpOnly: true,
        secure: !import.meta.dev,
        sameSite: 'lax',
        path: '/',
        maxAge: REFRESH_TOKEN_MAX_AGE,
    })
}

export const clearAuthCookies = (
    event: H3Event,
): void => {
    deleteCookie(event, 'access_token', {
        path: '/',
    })

    deleteCookie(event, 'refresh_token', {
        path: '/',
    })
}

export const getAccessToken = (
    event: H3Event,
): string | undefined => {
    return getCookie(event, 'access_token')
}

export const getRefreshToken = (
    event: H3Event,
): string | undefined => {
    return getCookie(event, 'refresh_token')
}

export const refreshSession = async (
    event: H3Event,
): Promise<AuthTokens> => {
    const refreshToken = getRefreshToken(event)

    if (!refreshToken) {
        clearAuthCookies(event)

        throw createError({
            statusCode: 401,
            statusMessage: 'Unauthorized',
        })
    }

    try {
        const tokens = await getRefreshedTokens(refreshToken)

        setAuthCookies(event, tokens)

        return tokens
    } catch {
        clearAuthCookies(event)

        throw createError({
            statusCode: 401,
            statusMessage: 'Session expired',
        })
    }
}