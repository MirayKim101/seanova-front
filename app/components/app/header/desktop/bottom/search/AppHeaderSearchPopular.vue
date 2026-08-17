<template>
  <section
      class="app-header-search__popular flex flex-col gap-5"
      aria-labelledby="app-header-search-popular-title"
  >
    <h3
        id="app-header-search-popular-title"
        class="
          app-header-search__popular-title
          text-heading-xs
          font-semibold
          text-text-default-heading
        "
    >
      Часто ищут
    </h3>

    <div
        class="
          app-header-search__popular-list
          flex
          gap-2
          overflow-x-auto
        "
    >
      <NuxtLink
          v-for="product in products"
          :key="product.id"
          :to="product.to"
          class="
            app-header-search__popular-card
            flex
            w-44
            shrink-0
            flex-col
            gap-3
            rounded-lg
            border
            border-border-base-subtle-default
            bg-surface
            p-3
          "
      >
        <AppNoImage
            :src="product.image"
            :alt="product.title"
            fit="contain"
            class="
              app-header-search__popular-image
              size-30
              rounded-lg
            "
        />

        <p
            class="
              app-header-search__popular-price
              text-body
              font-bold
              text-text-default-heading
            "
        >
          {{ product.price }}
        </p>

        <h4
            class="
              app-header-search__popular-title
              line-clamp-3
              text-body-sm
              font-normal
              text-text-default-heading
            "
        >
          {{ product.title }}
        </h4>

        <p
            class="
              app-header-search__popular-article
              truncate
              text-caption
              font-normal
              text-text-default-caption
            "
        >
          Артикул: {{ product.article }}
        </p>
      </NuxtLink>
    </div>
  </section>
</template>

<script setup lang="ts">
interface PopularProduct {
  id: string
  title: string
  article: string
  price: string
  image: string | null
  to: string
}

const products: PopularProduct[] = [
  {
    id: 'popular-bushing-1',
    title: 'Втулка подъемника F130-03.00.01.14',
    article: 'F130-03.00.01.14',
    price: '132 900 ₽',
    image: '/catalog-menu-test.png',
    to: '#',
  },
  {
    id: 'popular-bushing-2',
    title: 'Втулка подъемника F130-03.00.01.14',
    article: 'F130-03.00.01.14',
    price: '132 900 ₽',
    image: '/catalog-menu-test.png',
    to: '#',
  },
  {
    id: 'popular-bushing-3',
    title: 'Втулка подъемника F130-03.00.01.14',
    article: 'F130-03.00.01.14',
    price: '132 900 ₽',
    image: '/catalog-menu-test.png',
    to: '#',
  },

]
</script>