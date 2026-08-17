<template>
  <div class="app-catalog-section flex flex-col gap-4">
    <AppNoImage
        :src="section.picture"
        :alt="section.name"
        class="app-catalog-section__image size-25"
    />

    <NuxtLink class="flex items-center gap-2">
      <h3
          class="app-catalog-section__heading text-title-md font-semibold text-text-default-heading"
      >
        {{ section.name }}
      </h3>

      <div class="app-catalog-section__title-icon size-5 shrink-0">
        <IconChevronRight
            class="shrink-0 stroke-icon-base-default"
        />
      </div>
    </NuxtLink>

    <ul
        v-if="section.children.length"
        class="app-catalog-section__groups flex flex-col"
    >
      <li
          v-for="(item, index) in visibleItems"
          :key="item.id"
          v-memo="[item.id, item.name]"
          :class="[
            'app-catalog-section__group',
            hasMore && index === visibleItems.length - 1
              ? 'mb-0'
              : 'mb-3',
          ]"
      >
        <AppHeaderMegaMenuSectionItem
            :item="item"
        />
      </li>

      <li
          v-if="hasMore"
          :class="[
            'app-catalog-section__group',
            'grid grid-rows-[0fr] overflow-hidden opacity-0 transition-[grid-template-rows,opacity] duration-300 ease-out motion-reduce:transition-none',
            {
              'grid-rows-[1fr] opacity-100': isExpanded,
            },
          ]"
      >
        <ul
            :class="[
              'app-catalog-section__group-inner flex min-h-0 flex-col gap-3 overflow-hidden',
              {
                'pt-3': isExpanded,
              },
            ]"
        >
          <li
              v-for="item in hiddenItems"
              :key="item.id"
              v-memo="[item.id, item.name]"
              class="app-catalog-section__group"
          >
            <AppHeaderMegaMenuSectionItem
                :item="item"
            />
          </li>
        </ul>
      </li>
    </ul>

    <AppButton
        v-if="hasMore"
        variant="plain"
        class="w-fit items-start gap-1 bg-transparent p-0 justify-start -mt-1"
        :aria-expanded="isExpanded"
        @click="toggleExpanded"
    >
      <span class="text-body-sm font-normal text-text-error-default">
        {{ isExpanded ? 'Скрыть' : 'Еще' }}
      </span>

      <IconChevronRight
          class="
          size-4
          shrink-0
          rotate-90
          stroke-icon-secondary-default
          transition-transform
          transition-base
        "
          :class="{
          'rotate-270': isExpanded,
        }"
      />
    </AppButton>
  </div>
</template>

<script setup lang="ts">
import type { CatalogCategory } from '#shared/models/catalog/catalog.model'

const props = defineProps<{
  section: CatalogCategory
}>()

const visibleLimit = 5

const isExpanded = ref(false)

const visibleItems = computed(() => {
  return props.section.children.slice(0, visibleLimit)
})

const hiddenItems = computed(() => {
  return props.section.children.slice(visibleLimit)
})

const hasMore = computed(() => {
  return hiddenItems.value.length > 0
})

const toggleExpanded = (): void => {
  isExpanded.value = !isExpanded.value
}
</script>
