const getRussianPhoneNationalNumber = (
    value: string,
): string | null => {
    const digits = value.replace(/\D/g, '')

    if (
        digits.length === 11
        && (digits.startsWith('7') || digits.startsWith('8'))
    ) {
        return digits.slice(1)
    }

    if (digits.length === 10) {
        return digits
    }

    return null
}

export const formatPhone = (value: string): string => {
    const phone = getRussianPhoneNationalNumber(value)

    if (!phone) {
        return value
    }

    return `8 (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6, 8)}-${phone.slice(8, 10)}`
}

export const formatPhoneHref = (value: string): string => {
    const phone = getRussianPhoneNationalNumber(value)

    if (!phone) {
        return value
    }

    return `+7${phone}`
}