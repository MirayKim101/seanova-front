<template>
  <AppPopover
      :reference="popoverReference"
      align="start"
      :side-offset="12"
      content-class="
      app-catalog-button__popover
      h-[calc(100dvh-204px)]
      w-[var(--reka-popover-trigger-width)]
      overflow-hidden
      border-none
      p-0
    "
  >
    <template #trigger>
      <AppButton
          variant="plain"
          class="app-catalog-button gap-2 rounded-xl bg-surface-primary-default p-3 hover:bg-surface-primary-on-color-hover transition-colors duration-300 ease-in-out"

      >
        <template #leading>
          <IconCatalog class="shrink-0"/>
        </template>

        <span
            class="app-catalog-button__text text-body font-bold text-text-primary-on-color-default"
        >
          Каталог
        </span>
      </AppButton>
    </template>

    <div class="app-catalog-button__content size-full min-h-0">
      <AppHeaderMegaMenu :categories="categories"/>
    </div>
  </AppPopover>
</template>

<script setup lang="ts">
import type {CatalogCategory} from '#shared/models/catalog/catalog.model'

interface AppHeaderCatalogButtonProps {
  categories: CatalogCategory[]
  popoverReference?: HTMLElement | null
}

defineProps<AppHeaderCatalogButtonProps>()
</script>