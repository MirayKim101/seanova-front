<template>
  <nav
      class="app-header-navigation"
      aria-label="Основная навигация"
  >
    <ul class="app-header-navigation__list flex items-center gap-4">
      <li
          v-for="item in navigation"
          :key="item.id"
          :class="[
          'app-header-navigation__item',
          getVisibilityClass(item.visibility),
        ]"
      >
        <AppHeaderMenu
            v-if="item.type === 'menu'"
        />

        <NuxtLink
            v-else
            :to="item.to"
            :class="[
            'app-header-navigation__link',
            item.variant === 'accent'
              ? 'app-header-navigation__link--accent flex items-center gap-2 rounded-lg bg-surface-secondary-subtle-default px-3 py-1 text-text-secondary-default'
              : 'app-header-navigation__link--default text-text-default-body',
          ]"
        >
          <component
              :is="item.icon"
              v-if="item.icon"
              class="app-header-navigation__icon shrink-0 text-icon-secondary-default"
          />

          <span class="text-body font-medium transition-colors">
            {{ item.title }}
          </span>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
import type { NavigationVisibility } from '~/types/navigation/navigation'

import { navigation } from '~/utils/navigation'

const getVisibilityClass = (
    visibility?: NavigationVisibility,
): string => {
  switch (visibility) {
    case 'desktop':
      return 'hidden xl:block'

    case 'compact':
      return 'xl:hidden'

    case 'nav':
      return 'hidden nav:block'

    default:
      return ''
  }
}
</script>