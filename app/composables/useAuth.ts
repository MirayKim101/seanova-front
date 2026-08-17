import type { Login } from '#shared/schemas/auth/auth.schema'
import type { User } from '#shared/models/user/user.model'
import { stateKeys } from '~/utils/keys/state.keys'

export const useAuth = () => {

    const user = useState<User | null>(
        stateKeys.auth.user,
        () => null,
    )

    const isAuthenticated = computed(() => {
        return user.value !== null
    })

    const setUser = (value: User | null): void => {
        user.value = value
    }

    const login = async (
        credentials: Login,
    ): Promise<void> => {
        await $fetch('/api/auth/login', {
            method: 'POST',
            body: credentials,
        })

        const currentUser = await $fetch<User>(
            '/api/user/me',
        )

        setUser(currentUser)
    }

    const logout = async (): Promise<void> => {
        try {
            await $fetch('/api/auth/logout', {
                method: 'POST',
            })
        } finally {
            setUser(null)
        }

        await navigateTo('/')
    }


    return {
        user,
        isAuthenticated,
        login,
        logout,
        setUser,
    }
}