import type { User } from '#shared/models/user/user.model'
import type { UserDto } from '#shared/schemas/user/user.schema'

export const mapUser = (
    dto: UserDto,
): User => {
    return {
        id: dto.ID,
        firstName: dto.NAME,
        lastName: dto.LAST_NAME,
        middleName: dto.SECOND_NAME,
        email: dto.EMAIL,
        phone: dto.PERSONAL_PHONE,
        hasOrder: dto.HAS_ORDER,
    }
}