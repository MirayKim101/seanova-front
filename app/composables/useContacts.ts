import type { Contacts } from '#shared/models/content/contacts.model'
import { asyncDataKeys } from '~/utils/keys/async-data.keys'

export const useContacts = () => {
    return useFetch<Contacts>(
        '/api/content/contacts',
        {
            key: asyncDataKeys.content.contacts,
        },
    )
}