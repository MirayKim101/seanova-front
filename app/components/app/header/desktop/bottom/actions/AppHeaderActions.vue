<template>
  <div class="app-header-actions flex items-center gap-2">
    <AppButton
        to="/comparison"
        variant="primary-subtle"
        aria-label="Сравнение товаров"
        class="app-header-actions__button relative size-12 rounded-xl p-3 bg-surface-primary-subtle-default hover:bg-surface-primary-subtle-default"
    >
      <template #leading>
        <IconComparison class="app-header-actions__icon" />
      </template>

      <template
          v-if="compareCount > 0"
          #badge
      >
        <AppBadge
            class="
            rounded
            bg-[linear-gradient(279.44deg,#f7cccc_-3.58%,#e86666_14.96%,#e13333_33.95%,#d90000_54.21%,#b40606_96.5%)]
            p-1
            text-[10px]
            font-semibold
            leading-[120%]
            text-on-color-body
          "
        >
          {{ compareCount }}
        </AppBadge>
      </template>
    </AppButton>

    <AppButton
        to="/favorites"
        variant="primary-subtle"
        aria-label="Избранные товары"
        class="app-header-actions__button relative size-12 rounded-xl p-3 bg-surface-primary-subtle-default hover:bg-surface-primary-subtle-default"
    >
      <template #leading>
        <IconHeart class="app-header-actions__icon" />
      </template>

      <template
          v-if="favoritesCount > 0"
          #badge
      >
        <AppBadge
            class="
            rounded
            bg-[linear-gradient(279.44deg,#f7cccc_-3.58%,#e86666_14.96%,#e13333_33.95%,#d90000_54.21%,#b40606_96.5%)]
            p-1
            text-[10px]
            font-semibold
            leading-[120%]
            text-on-color-body
          "
        >
          {{ favoritesCount }}
        </AppBadge>
      </template>
    </AppButton>

    <AppButton
        to="/cart"
        variant="primary-subtle"
        aria-label="Корзина"
        class="app-header-actions__button relative size-12 rounded-xl p-3 bg-surface-primary-subtle-default hover:bg-surface-primary-subtle-default"
    >
      <template #leading>
        <IconCart class="app-header-actions__icon" />
      </template>

      <template
          v-if="cartCount > 0"
          #badge
      >
        <AppBadge
            class="
            rounded
            bg-[linear-gradient(279.44deg,#f7cccc_-3.58%,#e86666_14.96%,#e13333_33.95%,#d90000_54.21%,#b40606_96.5%)]
            p-1
            text-[10px]
            font-semibold
            leading-[120%]
            text-on-color-body
          "
        >
          {{ cartCount }}
        </AppBadge>
      </template>
    </AppButton>
  </div>
</template>

<script setup lang="ts">
const compareCount = ref(2)
const favoritesCount = ref(5)
const cartCount = ref(3)
</script>