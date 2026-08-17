<template>
  <NuxtLink class="app-catalog-section-item text-body font-normal text-text-default-body">
    {{ item.name }}
  </NuxtLink>
</template>

<script setup lang="ts">
import type { CatalogCategory } from '#shared/models/catalog/catalog.model'

defineProps<{
  item: CatalogCategory
}>()
</script>