import { logout } from '#server/services/auth.service'
import {
    clearAuthCookies,
    getRefreshToken,
} from '#server/utils/auth'

export default defineEventHandler(async (event) => {
    const refreshToken = getRefreshToken(event)

    if (!refreshToken) {
        clearAuthCookies(event)

        return {
            success: true,
        }
    }

    try {
        await logout({
            refreshToken,
        })
    } finally {
        clearAuthCookies(event)
    }

    return {
        success: true,
    }
})