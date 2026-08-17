<template>
  <div
      v-if="regions"
      class="app-header-location"
  >
    <AppRegionDialog
        :regions="regions"
        @select="setRegion"
    >
      <template #trigger>
        <AppButton
            variant="plain"
            class="app-header-location__button gap-2 bg-transparent p-0 hover:bg-transparent"
        >
          <template #leading>
            <IconLocation />
          </template>

          <span
              class="app-header-location__city text-body-sm font-normal text-text-base-default underline [text-decoration-skip-ink:none]"
          >
            {{ currentRegion?.name ?? 'Выберите город' }}
          </span>
        </AppButton>
      </template>
    </AppRegionDialog>
  </div>
</template>

<script setup lang="ts">
const { data: regions } = await useRegions()

const {currentRegion, setRegion} = useCurrentRegion(regions)
</script>