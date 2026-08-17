<template>
  <div class="app-header-search relative w-full max-w-194.5">
    <AppPopover
        v-model:open="isOpen"
        align="center"
        trigger-mode="anchor"
        ignore-interact-outside-selector=".app-header-search"
        :side-offset="12"
        content-class="
          app-header-search__popover
          flex
          w-full
          max-w-204.5
          max-h-[calc(100dvh-180px)]
          overflow-hidden
          p-8
        "
    >
      <template #trigger>
        <AppSearch
            v-model="searchQuery"
            input-id="app-header-search"
            placeholder="Найти среди 6 000 товаров..."
            submit-text="Найти"
            :show-submit="true"
            submit-placement="inside"
            aria-label="Поиск по каталогу"
            class="app-header-search__form"
            control-class="relative h-12 rounded-xl py-0 pr-0"
            field-class="gap-4"
            leading-class="size-5 stroke-icon-primary-default"
            clear-class="mr-28.5 size-6 bg-transparent hover:bg-transparent"
            clear-icon-class="size-5 stroke-icon-base-default"
            submit-class="absolute inset-y-0 right-0 w-full max-w-24.5 px-6 py-3"
            @focus="openSearch"
            @click="openSearch"
            @submit="handleSubmit"
            @clear="handleClear"
        />
      </template>

      <AppHeaderSearchResults
          :search-query="searchQuery"
          @select="handleSelect"
      />
    </AppPopover>
  </div>
</template>

<script setup lang="ts">
const searchQuery = ref('')
const isOpen = ref(false)

const openSearch = (): void => {
  isOpen.value = true
}

const handleClear = (): void => {
  searchQuery.value = ''
}

const handleSubmit = (value: string): void => {
  searchQuery.value = value
  isOpen.value = true
}

const handleSelect = (): void => {
  isOpen.value = false
}
</script>