<template>
  <AppCommand
      :groups="productSearchGroups"
      :get-key="getResultKey"
      :get-value="getResultValue"
      :search="searchQuery"
      :show-empty="false"
      class="
        app-header-search__command
        flex
        min-h-0
        w-full
        flex-1
        flex-col
      "
      list-class="
        app-header-search__results
        min-h-0
        flex-1
        overflow-y-auto
        pr-10
      "
      group-class="
        app-header-search__products
        flex
        flex-col
        gap-2
      "
      item-class="app-header-search__product-result-item"
      @select="handleSelect"
  >
    <template #before>
      <h2
          class="
            app-header-search__results-title
            mb-6
            text-title-md
            font-semibold
            text-text-default-heading
          "
      >
        Результаты поиска
      </h2>
    </template>

    <template #group-before>
      <h3
          class="
            app-header-search__products-title
            mb-3
            text-caption
            font-normal
            text-text-default-descriptor
          "
      >
        Товары
      </h3>
    </template>

    <template #item="{ item }">
      <AppHeaderSearchProductItem
          :item="item"
          :search-query="searchQuery"
      />
    </template>

    <template #group-after>
      <NuxtLink
          v-if="hasProductResults"
          :to="catalogSearchLink"
          class="
            app-header-search__all-results
            mb-6
            flex
            h-10
            w-full
            items-center
            justify-center
            gap-2
            rounded-lg
            bg-surface-base-subtle-default
            text-body-sm
            font-semibold
            text-text-default-heading
          "
      >
        <IconSearch
            class="
              app-header-search__all-results-icon
              size-4
              stroke-icon-base-default
            "
        />

        <span class="app-header-search__all-results-text">
          Все результаты
        </span>
      </NuxtLink>
    </template>

    <template #after>
      <div
          class="
            app-header-search__content
            flex
            flex-col
            gap-6
            border-t
            border-border-base-subtle-default
            pt-6
          "
      >
        <AppHeaderSearchArticles />

        <AppHeaderSearchPopular />
      </div>
    </template>
  </AppCommand>
</template>

<script setup lang="ts">
import type { AppCommandGroup } from '~/types/components/app-command'

type SearchResultType = 'product'

interface SearchResult {
  id: string
  type: SearchResultType
  title: string
  article: string
}

const props = defineProps<{
  searchQuery: string
}>()

const emit = defineEmits<{
  select: []
}>()

const productResults: SearchResult[] = [
  {
    id: 'product-f130-lift-bushing',
    type: 'product',
    title: 'Втулка подъемника F130-03.00.01.14',
    article: 'F130-03.00.01.14',
  },
  {
    id: 'product-f60-remote-switch',
    type: 'product',
    title: 'Переключатель дистанционного управления F60-02.00.03.04',
    article: 'F60-02.00.03.04 (20327020)',
  },
  {
    id: 'product-f60-switch',
    type: 'product',
    title: 'Переключатель управления',
    article: 'F60-02.00.03.04 (20327020)',
  },
]

const productSearchGroups = computed<AppCommandGroup<SearchResult>[]>(() => {
  if (!productResults.length) {
    return []
  }

  return [
    {
      id: 'products',
      heading: 'Товары',
      items: productResults,
    },
  ]
})

const hasProductResults = computed<boolean>(() => {
  return productResults.length > 0
})

const catalogSearchLink = computed(() => {
  return {
    path: '/catalog',
    query: props.searchQuery
        ? {
          q: props.searchQuery,
        }
        : undefined,
  }
})

const getResultKey = (item: SearchResult): string => {
  return item.id
}

const getResultValue = (item: SearchResult): string => {
  return item.title
}

const handleSelect = (): void => {
  emit('select')
}
</script>