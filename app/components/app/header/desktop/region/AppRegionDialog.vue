<template>
  <AppDialog class="h-full w-full max-w-255 gap-6 sm:h-145 sm:max-w-255">
    <template #trigger>
      <slot name="trigger" />
    </template>

    <template #title>
      Выберите город
    </template>

    <template #description>
      <span class="sr-only">
        Выберите город вашего региона
      </span>
    </template>

    <template #default="{ close }">
      <div
          class="app-region-dialog__content flex h-full min-h-0 flex-col gap-[clamp(1.25rem,1.192rem+0.26vw,1.5rem)]"
      >
        <div class="app-region-dialog__selection flex flex-col gap-4">
          <AppSearch
              v-model="searchQuery"
              placeholder="Поиск..."
              :show-submit="false"
              aria-label="Поиск города..."
              class="app-region-dialog__search"
          />

          <div class="app-region-dialog__popular flex items-center gap-5">
            <AppButton
                v-for="city in popularCities"
                :key="city.id"
                variant="plain"
                class="app-region-dialog__popular-city bg-transparent p-0 hover:bg-transparent"
                @click="selectRegion(city, close)"
            >
              <span
                  class="text-title-sm font-semibold text-text-default-heading underline decoration-dotted decoration-2 underline-offset-2 transition-base hover:text-text-base-hover [text-decoration-skip-ink:none]"
              >
                {{ city.name }}
              </span>
            </AppButton>
          </div>
        </div>

        <div
            class="app-region-dialog__cities grid min-h-0 flex-1 grid-cols-1 content-start gap-4 overflow-y-auto sm:grid-cols-2 sm:gap-8 md:grid-cols-3"
        >
          <div
              v-for="group in filteredCityGroups"
              :key="group.letter"
              class="app-region-dialog__city-group flex items-start gap-4"
          >
            <span
                class="app-region-dialog__letter shrink-0 text-body font-semibold text-text-secondary-default"
            >
              {{ group.letter }}
            </span>

            <div class="app-region-dialog__city-list flex flex-col items-start gap-4">
              <AppButton
                  v-for="city in group.cities"
                  :key="city.id"
                  variant="plain"
                  class="app-region-dialog__city justify-start bg-transparent p-0 hover:bg-transparent"
                  @click="selectRegion(city, close)"
              >
                <span
                    class="text-body font-normal text-text-default-heading transition-base hover:text-text-base-hover"
                >
                  {{ city.name }}
                </span>
              </AppButton>
            </div>
          </div>
        </div>
      </div>
    </template>
  </AppDialog>
</template>

<script setup lang="ts">
import type {
  Region,
  RegionGroup,
} from '#shared/models/content/regions.model'

const props = defineProps<{
  regions: RegionGroup[]
}>()

const emit = defineEmits<{
  select: [region: Region]
}>()

const searchQuery = ref('')

const normalizedSearchQuery = computed(() => {
  return searchQuery.value
      .trim()
      .toLocaleLowerCase('ru-RU')
})

const popularCities = computed<Region[]>(() => {
  return props.regions
      .flatMap(group => group.cities)
      .filter(region => region.isTop)
})

const filteredCityGroups = computed<RegionGroup[]>(() => {
  if (!normalizedSearchQuery.value) {
    return props.regions
  }

  return props.regions
      .map(group => ({
        ...group,
        cities: group.cities.filter(region =>
            region.name
                .toLocaleLowerCase('ru-RU')
                .includes(normalizedSearchQuery.value),
        ),
      }))
      .filter(group => group.cities.length > 0)
})

const selectRegion = (
    region: Region,
    close: () => void,
): void => {
  emit('select', region)
  close()
}
</script>