import { createHash } from 'node:crypto'
import type { AuthTokens } from '#shared/schemas/auth/auth.schema'
import { refresh } from '#server/services/auth.service'

interface RefreshEntry {
    promise: Promise<AuthTokens>
    cleanupTimer?: ReturnType<typeof setTimeout>
}

const REFRESH_GRACE_PERIOD = 5_000

const refreshRegistry = new Map<string, RefreshEntry>()

const createRefreshKey = (
    refreshToken: string,
): string => {
    return createHash('sha256')
        .update(refreshToken)
        .digest('hex')
}

const executeRefresh = async (
    refreshToken: string,
): Promise<AuthTokens> => {
    const response = await refresh({
        refreshToken,
    })

    if (response.status === 'error') {
        throw createError({
            statusCode: 401,
            statusMessage: 'Session expired',
        })
    }

    return response.data
}

export const getRefreshedTokens = (
    refreshToken: string,
): Promise<AuthTokens> => {
    const key = createRefreshKey(refreshToken)

    const existingEntry = refreshRegistry.get(key)

    if (existingEntry) {
        return existingEntry.promise
    }

    const promise = executeRefresh(refreshToken)

    const entry: RefreshEntry = {
        promise,
    }

    refreshRegistry.set(key, entry)

    void promise
        .then(() => {
            entry.cleanupTimer = setTimeout(() => {
                refreshRegistry.delete(key)
            }, REFRESH_GRACE_PERIOD)
        })
        .catch(() => {
            refreshRegistry.delete(key)
        })

    return promise
}