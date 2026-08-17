<template>
  <div class="app-catalog-content flex flex-col gap-10">
    <NuxtLink to="#" class="app-catalog-content__link flex items-center gap-4 ">
      <h3 class="app-catalog-content__title text-heading-md font-semibold text-text-default-heading">
        {{ category.name }}
      </h3>

      <div class="app-catalog-content__link-icon rounded-lg p-1 w-8 h-8 bg-surface-base-subtle-default">
        <IconChevronRight class="w-6 h-6 shrink-0 stroke-icon-base-default"/>
      </div>
    </NuxtLink>


    <div class="app-catalog-content__sections grid grid-cols-3 gap-10">
      <div
          v-for="(column, columnIndex) in sectionColumns"
          :key="columnIndex"
          class="app-catalog-content__column flex min-w-0 flex-col gap-10"
      >
        <AppHeaderMegaMenuSection
            v-for="section in column"
            :key="section.id"
            :section="section"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type {CatalogCategory} from '#shared/models/catalog/catalog.model'

const props = defineProps<{
  category: CatalogCategory
}>()

const columnCount = 3

const sectionColumns = computed(() => {
  const columnSize = Math.ceil(props.category.children.length / columnCount)

  return Array.from(
      {
        length: columnCount,
      },
      (_, columnIndex) => {
        const startIndex = columnIndex * columnSize

        return props.category.children.slice(
            startIndex,
            startIndex + columnSize,
        )
      },
  )
})
</script>
