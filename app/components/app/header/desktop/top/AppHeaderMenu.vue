<template>
  <AppSheet
      side="left"
      content-class="
      app-header-menu__sheet
      !inset-y-auto
      !top-5
      !bottom-5
      !left-5
      !h-auto
      !w-[calc(100vw-40px)]
      !max-w-[440px]
    "
  >
    <template #trigger>
      <AppButton
          variant="plain"
          class="app-header-navigation__menu-button gap-2 rounded-lg bg-surface-secondary px-2 py-1"
          aria-label="Открыть меню"
      >
        <template #leading>
          <IconMenu class="app-header-navigation__menu-icon" />
        </template>

        <span
            class="app-header-navigation__menu-text text-body font-medium text-text-default-body"
        >
          Меню
        </span>
      </AppButton>
    </template>

    <AppHeaderMenuContent />
  </AppSheet>
</template>

<script setup lang="ts">
</script>