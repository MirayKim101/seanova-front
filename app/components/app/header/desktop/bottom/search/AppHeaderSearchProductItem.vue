<template>
  <article
      class="
        app-header-search__product-result
        flex
        h-18
        w-full
        items-center
        justify-between
        gap-4
        rounded-lg
        p-2
        transition-base
        hover:bg-surface-base-subtle-default
      "
  >
    <div class="app-header-search__product-result-text min-w-0">
      <h4
          class="
            app-header-search__product-result-title
            line-clamp-2
            text-body-sm
            font-normal
            text-text-default-body
          "
      >
        <span
            v-for="(part, index) in highlightedTextParts"
            :key="`${part.text}-${index}`"
            :class="{
              'app-header-search__product-result-highlight text-text-secondary-default':
                part.isHighlighted,
            }"
        >
          {{ part.text }}
        </span>
      </h4>

      <p
          class="
            app-header-search__product-result-article
            mt-1
            truncate
            text-caption
            font-normal
            text-text-default-caption
          "
      >
        Артикул: {{ item.article }}
      </p>
    </div>

    <span
        class="
          app-header-search__product-result-action
          flex
          h-full
          w-8
          shrink-0
          items-center
          justify-center
          rounded-lg
          bg-surface-base-subtle-default
        "
    >
      <IconArrowUpRight
          class="
            app-header-search__product-result-icon
            shrink-0
            stroke-icon-base-default
          "
      />
    </span>
  </article>
</template>

<script setup lang="ts">
interface SearchResult {
  id: string
  type: 'product'
  title: string
  article: string
}

interface HighlightedTextPart {
  text: string
  isHighlighted: boolean
}

const props = defineProps<{
  item: SearchResult
  searchQuery: string
}>()

const highlightedTextParts = computed<HighlightedTextPart[]>(() => {
  const value = props.item.title

  const normalizedQuery = props.searchQuery
      .trim()
      .toLocaleLowerCase('ru-RU')

  if (!normalizedQuery) {
    return [
      {
        text: value,
        isHighlighted: false,
      },
    ]
  }

  const normalizedValue = value.toLocaleLowerCase('ru-RU')
  const parts: HighlightedTextPart[] = []

  let currentIndex = 0
  let matchIndex = normalizedValue.indexOf(normalizedQuery)

  while (matchIndex !== -1) {
    if (matchIndex > currentIndex) {
      parts.push({
        text: value.slice(currentIndex, matchIndex),
        isHighlighted: false,
      })
    }

    const matchEndIndex = matchIndex + normalizedQuery.length

    parts.push({
      text: value.slice(matchIndex, matchEndIndex),
      isHighlighted: true,
    })

    currentIndex = matchEndIndex

    matchIndex = normalizedValue.indexOf(
        normalizedQuery,
        currentIndex,
    )
  }

  if (currentIndex < value.length) {
    parts.push({
      text: value.slice(currentIndex),
      isHighlighted: false,
    })
  }

  return parts
})
</script>