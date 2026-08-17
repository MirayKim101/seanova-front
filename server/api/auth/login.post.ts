import { loginSchema } from '#shared/schemas/auth/auth.schema'
import { login } from '#server/services/auth.service'
import { setAuthCookies } from '#server/utils/auth'

export default defineEventHandler(async (event) => {
    const body: unknown = await readBody(event)

    const credentials = loginSchema.safeParse(body)

    if (!credentials.success) {
        throw createError({
            statusCode: 400,
            statusMessage: 'Invalid login request',
        })
    }

    const response = await login(credentials.data)

    if (response.status === 'error') {
        throw createError({
            statusCode: 401,
            statusMessage: 'Неверный логин или пароль',
        })
    }

    setAuthCookies(event, response.data)

    return {
        success: true,
    }
})