<template>
  <div class="app-header-menu-content flex flex-col size-full">
    <div class="app-header-menu-content__menu flex flex-col gap-6">
      <AppHeaderLocation />

      <nav
          class="app-header-menu-content__navigation"
          aria-label="Меню сайта"
      >
        <ul class="app-header-menu-content__list flex flex-col gap-4 items-start">
          <li
              v-for="link in navigationLinks"
              :key="link.id"
              class="app-header-menu-content__item"
          >
            <NuxtLink
                :to="link.to"
                :class="[
                  'app-header-navigation__link',
                  'app-header-menu-content__link',
                  link.variant === 'accent'
                    ? 'app-header-navigation__link--accent flex items-center gap-2 rounded-lg bg-surface-secondary-subtle-default px-3 py-1 text-text-secondary-default'
                    : 'app-header-navigation__link--default text-text-default-body',
                ]"
            >
              <component
                  :is="link.icon"
                  v-if="link.icon"
                  class="app-header-navigation__icon shrink-0 text-icon-secondary-default"
              />

              <span class="text-body font-medium transition-colors">
                  {{ link.title }}
                </span>
            </NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <div v-if="contacts" class="app-header-menu-content__info mt-auto">
      <AppHeaderContactsContent :title-visible="false" :contacts="contacts" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { NavigationLinkItem } from '~/types/navigation/navigation'

import { navigation } from '~/utils/navigation'

const { data: contacts } = await useContacts()

const navigationLinks = computed<NavigationLinkItem[]>(() => {
  return navigation.filter(
      (item): item is NavigationLinkItem => item.type === 'link',
  )
})
</script>