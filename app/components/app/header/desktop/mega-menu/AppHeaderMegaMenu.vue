<template>
  <AppTabs
      v-if="categories?.length"
      :items="categories"
      :get-value="getCategoryValue"
      orientation="vertical"
      class="
        app-catalog-menu
        grid
        gap-0
        h-full
        min-h-0
        w-full
        grid-cols-[424px_minmax(0,1fr)]
        overflow-hidden
      "
      list-class="
        app-catalog-menu__list
        h-full
        min-h-0
        w-full
        flex-col
        items-stretch
        gap-3
        overflow-x-hidden
        overflow-y-auto
        bg-surface-secondary
        p-8
        justify-start
      "

      content-class=" app-catalog-menu__content
  h-full
  min-h-0
  overflow-x-hidden
  overflow-y-auto
  p-8"
  >
    <template #trigger="{ item }">
      <AppHeaderMegaMenuSidebarItem
          :category="item"
      />
    </template>

    <template #content="{ item }">
      <AppHeaderMegaMenuContent
          :category="item"
      />
    </template>
  </AppTabs>
</template>
<script setup lang="ts">
import type { CatalogCategory } from '#shared/models/catalog/catalog.model'

defineProps<{
  categories: CatalogCategory[]
}>()

const getCategoryValue = (
    category: CatalogCategory,
): string => {
  return String(category.id)
}
</script>

<style>

</style>
