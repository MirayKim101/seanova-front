import type { User } from '#shared/schemas/user/user.schema'

export default defineNuxtPlugin(async () => {
    const { setUser } = useAuth()

    const requestFetch = useRequestFetch()

    try {
        const user = await requestFetch<User>(
            '/api/user/me',
        )

        setUser(user)
    } catch {
        setUser(null)
    }
})