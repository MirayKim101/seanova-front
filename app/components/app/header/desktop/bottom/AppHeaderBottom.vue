<template>
  <div ref="headerBottomRef" class="app-header-bottom flex items-center justify-between p-5 pt-3">
    <AppLogo class="app-header-bottom-logo w-[clamp(10.125rem,9.173rem+4.23vw,14.25rem)] h-auto"/>

    <AppHeaderCatalogButton :categories="categories ?? []" :popover-reference="headerBottomRef"/>

    <AppHeaderSearch/>

    <AppHeaderActions/>

    <!--    <button>Кнопка</button>-->
  </div>
</template>

<script setup lang="ts">

const headerBottomRef = useTemplateRef<HTMLElement>('headerBottomRef')

const {data: categories} = await useCatalogMenu()
</script>

