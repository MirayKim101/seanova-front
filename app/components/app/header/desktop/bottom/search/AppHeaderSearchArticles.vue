<template>
  <section
      class="app-header-search__articles flex flex-col gap-3"
      aria-labelledby="app-header-search-articles-title"
  >
    <h3
        id="app-header-search-articles-title"
        class="text-caption font-normal text-text-default-caption"
    >
      Статьи
    </h3>

    <div class="flex flex-col gap-2">
      <NuxtLink
          v-for="article in articles"
          :key="article.id"
          :to="article.to"
          class="
            app-header-search__article
            flex
            h-29
            min-w-0
            items-center
            gap-4
            rounded-xl
            p-2
          "
      >
        <AppNoImage
            :src="article.image"
            :alt="article.title"
            fit="contain"
            class="
              app-header-search__article-image
              h-25
              w-40
              shrink-0
              rounded-lg
            "
        />

        <h4
            class="
              app-header-search__article-title
              min-w-0
              text-body
              font-semibold
              text-text-default-heading
            "
        >
          {{ article.title }}
        </h4>

        <span
            class="
              app-header-search__article-action
              flex
              h-full
              w-8
              shrink-0
              items-center
              justify-center
              rounded-xl
              bg-surface-base-subtle-default
            "
        >
          <IconArrowUpRight
              class="
                app-header-search__article-icon
                shrink-0
                stroke-icon-base-default
              "
          />
        </span>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
interface SearchArticle {
  id: string
  title: string
  image: string | null
  to: string
}

const articles: SearchArticle[] = [
  {
    id: 'boat-engine-types',
    title: 'Как выбрать лодочный мотор: характеристики, типы и особенности',
    image: '/catalog-menu-test.png',
    to: '#',
  },
  {
    id: 'boat-engine-choice',
    title: 'Как выбрать лодочный мотор: характеристики, типы и особенности',
    image: '/catalog-menu-test.png',
    to: '#',
  },
]
</script>