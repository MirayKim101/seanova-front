import { z } from 'zod'

export const loginSchema = z.object({
    login: z.string().min(1),
    password: z.string().min(1),
})

export type Login = z.infer<typeof loginSchema>

export const authTokensSchema = z.object({
    accessToken: z.string().min(1),
    refreshToken: z.string().min(1),
})

export type AuthTokens = z.infer<typeof authTokensSchema>

export const authErrorSchema = z.object({
    message: z.string(),
    code: z.union([
        z.number(),
        z.string(),
    ]),
    customData: z.unknown().nullable(),
})

export type AuthError = z.infer<typeof authErrorSchema>

export const authSuccessResponseSchema = z.object({
    status: z.literal('success'),
    data: authTokensSchema,
    errors: z.array(authErrorSchema),
})

export const authErrorResponseSchema = z.object({
    status: z.literal('error'),
    data: z.null(),
    errors: z.array(authErrorSchema),
})

export const authResponseSchema = z.discriminatedUnion('status', [
    authSuccessResponseSchema,
    authErrorResponseSchema,
])

export type AuthResponse = z.infer<typeof authResponseSchema>

export const refreshRequestSchema = z.object({
    refreshToken: z.string().min(1),
})

export type RefreshRequest = z.infer<typeof refreshRequestSchema>

export const logoutRequestSchema = z.object({
    refreshToken: z.string().min(1),
})

export type LogoutRequest = z.infer<typeof logoutRequestSchema>