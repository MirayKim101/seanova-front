<template>
  <div class="app-header-contacts__content flex flex-col gap-5">
    <h3 v-if="titleVisible"
        class="app-header-contacts__content-title text-body font-semibold text-text-default-heading"
    >
      Контакты компании
    </h3>

    <div
        v-if="contacts.mainPhone || contacts.salesOfficePhone"
        class="app-header-contacts__contact-list flex flex-col gap-3"
    >
      <div
          v-if="contacts.mainPhone"
          class="app-header-contacts__contact flex flex-col gap-2"
      >
        <h4
            class="app-header-contacts__contact-title text-body-sm font-normal text-text-default-caption"
        >
          Помощь в подборе
        </h4>

        <a
            :href="`tel:${formatPhoneHref(contacts.mainPhone)}`"
            class="app-header-contacts__contact-link flex items-center gap-1"
        >
          <IconPhone
              class="app-header-contacts__contact-icon size-5 text-icon-base-default"
          />

          <span
              class="app-header-contacts__contact-value text-heading-xs font-semibold text-text-base-default"
          >
            {{ formatPhone(contacts.mainPhone) }}
          </span>
        </a>
      </div>

      <div
          v-if="contacts.salesOfficePhone"
          class="app-header-contacts__contact flex flex-col gap-2"
      >
        <h4
            class="app-header-contacts__contact-title text-body-sm font-normal text-text-default-caption"
        >
          Офис продаж
        </h4>

        <a
            :href="`tel:${formatPhoneHref(contacts.salesOfficePhone)}`"
            class="app-header-contacts__contact-link flex items-center gap-1"
        >
          <IconAdditionalPhone
              class="app-header-contacts__contact-icon size-5 text-icon-base-default"
          />

          <span
              class="app-header-contacts__contact-value text-heading-xs font-semibold text-text-base-default"
          >
            {{ formatPhone(contacts.salesOfficePhone) }}
          </span>
        </a>
      </div>
    </div>

    <div
        v-if="contacts.vkUrl || contacts.youtubeUrl"
        class="app-header-contacts__socials flex items-center gap-3"
    >
      <a
          v-if="contacts.vkUrl"
          :href="contacts.vkUrl"
          class="app-header-contacts__social-link flex size-10 items-center justify-center"
          aria-label="ВКонтакте"
      >
        <IconVk />
      </a>

      <a
          v-if="contacts.youtubeUrl"
          :href="contacts.youtubeUrl"
          class="app-header-contacts__social-link flex size-10 items-center justify-center"
          aria-label="YouTube"
      >
        <IconYouTube />
      </a>
    </div>

    <div
        v-if="contacts.email || contacts.workTime"
        class="app-header-contacts__info flex flex-col gap-4 rounded-lg bg-surface-secondary p-5"
    >
      <a
          v-if="contacts.email"
          :href="`mailto:${contacts.email}`"
          class="app-header-contacts__email flex items-center gap-3"
      >
        <IconEmail class="app-header-contacts__email-icon" />

        <span
            class="app-header-contacts__email-value text-heading-xs font-semibold text-text-primary-default"
        >
          {{ contacts.email }}
        </span>
      </a>

      <div
          v-if="contacts.workTime || contacts.address"
          class="app-header-contacts__details flex flex-col gap-3"
      >
        <p
            class="app-header-contacts__schedule text-body-sm font-normal text-text-default-body"
        >
          {{ contacts.workTime }}
        </p>

        <p
            class="app-header-contacts__address text-body-sm font-normal text-text-default-body"
        >
          {{ contacts.address }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Contacts } from '#shared/models/content/contacts.model'
import {formatPhone, formatPhoneHref} from '#shared/utils/phone'

withDefaults(
    defineProps<{
      contacts: Contacts
      titleVisible?: boolean
    }>(),
    {
      titleVisible: true,
    },
)
</script>