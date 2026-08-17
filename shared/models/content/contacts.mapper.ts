import type { ContactsDto } from '#shared/schemas/content/contacts.schema'
import type { Contacts } from '#shared/models/content/contacts.model'

export const mapContactsDtoToContacts = (
    dto: ContactsDto,
): Contacts => {
    return {
        mainPhone: dto.MAIN_PHONE,
        salesOfficePhone: dto.SALE_OFFICE_PHONE,
        email: dto.MAIN_EMAIL,
        workTime: dto.WORK_TIME,
        vkUrl: dto.LINK_VK,
        youtubeUrl: dto.LINK_YOUTUBE,
        address: dto.ADDRESS,
    }
}