import {
    authResponseSchema,
    type AuthResponse,
    type Login,
    type LogoutRequest,
    type RefreshRequest,
} from '#shared/schemas/auth/auth.schema'



export const login = async (
    credentials: Login,
): Promise<AuthResponse> => {
    const config = useRuntimeConfig()

    const response = await $fetch<unknown>(
        `${config.bitrixApiBaseUrl}/api/auth`,
        {
            method: 'POST',
            body: credentials,
        },
    )

    return authResponseSchema.parse(response)
}

export const refresh = async (
    payload: RefreshRequest,
): Promise<AuthResponse> => {
    const config = useRuntimeConfig()

    const response = await $fetch<unknown>(
        `${config.bitrixApiBaseUrl}/api/auth/refresh`,
        {
            method: 'POST',
            body: payload,
        },
    )

    return authResponseSchema.parse(response)
}

export const logout = async (
    payload: LogoutRequest,
): Promise<void> => {
    const config = useRuntimeConfig()

    await $fetch(
        `${config.bitrixApiBaseUrl}/api/auth/logout`,
        {
            method: 'POST',
            body: payload,
        },
    )
}