export interface User {
    id: number
    firstName: string
    lastName: string
    middleName: string | null
    email: string
    phone: string | null
    hasOrder: boolean
}