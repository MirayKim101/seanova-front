import type { H3Event } from 'h3'

import type { Contacts } from '#shared/models/content/contacts.model'
import type { RegionGroup } from '#shared/models/content/regions.model'

import { mapContactsDtoToContacts } from '#shared/models/content/contacts.mapper'
import { mapRegionGroupsDtoToRegionGroups } from '#shared/models/content/regions.mapper'

import { contactsResponseSchema } from '#shared/schemas/content/contacts.schema'
import { regionsResponseSchema } from '#shared/schemas/content/regions.schema'

import { apiFetch } from '#server/utils/api'

export const getContacts = async (
    event: H3Event,
): Promise<Contacts> => {
    const response = await apiFetch(
        event,
        '/api/content/contacts',
    )

    const parsed = contactsResponseSchema.parse(response)

    return mapContactsDtoToContacts(parsed.data)
}

export const getRegions = async (
    event: H3Event,
): Promise<RegionGroup[]> => {
    const response = await apiFetch(
        event,
        '/api/content/regions',
    )

    const parsed = regionsResponseSchema.parse(response)

    return mapRegionGroupsDtoToRegionGroups(parsed.data)
}