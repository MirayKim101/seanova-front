<template>
  <div
      class="
      app-header-desktop
      fixed
      top-5
      inset-x-20
    "
  >
    <div class="app-header-desktop__wrapper container">
      <div
          class="
          app-header-desktop__content
          flex
          w-full
          flex-col
          rounded-2xl
          outline
          outline-border-base-subtle-default
          bg-surface
          shadow-header
        "
      >
        <AppHeaderTop />

        <AppHeaderBottom />
      </div>
    </div>
  </div>
</template>