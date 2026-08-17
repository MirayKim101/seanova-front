<template>
  <div
      v-if="contacts"
      class="app-header-contacts flex items-center gap-3"
  >
    <span
        v-if="contacts.mainPhone"
        class="app-header-contacts__label hidden text-body-sm font-normal text-text-default-caption 2xl:inline"
    >
      Помощь в выборе
    </span>

    <AppPopover
        :reference="popoverReference"
        align="start"
        :side-offset="28"
        content-class="app-header-contacts__popover w-[400px] bg-page p-5"
    >
      <template #trigger>
        <AppButton
            variant="plain"
            class="app-header-contacts__trigger group gap-3 bg-transparent p-0 hover:bg-transparent"
            aria-label="Контактная информация"
        >
          <span
              v-if="contacts.mainPhone"
              class="app-header-contacts__phone flex items-center gap-1"
          >
            <IconPhone
                class="app-header-contacts__phone-icon size-5 text-icon-base-default"
            />

            <span
                class="app-header-contacts__phone-number text-body font-semibold text-text-base-default"
            >
              {{ formatPhone(contacts.mainPhone) }}
            </span>
          </span>

          <IconQuestion
              class="app-header-contacts__question-icon text-icon-base-default transition-base group-data-[state=open]:text-icon-secondary-default"
          />
        </AppButton>
      </template>

      <AppHeaderContactsContent :contacts="contacts" />
    </AppPopover>
  </div>
</template>

<script setup lang="ts">
import { formatPhone } from '#shared/utils/phone'

interface AppHeaderContactsProps {
  popoverReference?: HTMLElement | null
}

const {
  popoverReference,
} = defineProps<AppHeaderContactsProps>()

const { data: contacts } = await useContacts()
</script>