<template>
  <div ref="headerTopRef" class="app-header-top flex items-center justify-between p-5 pb-3 border-b border-border-base-subtle-default">
    <div class="app-header-top__navigation flex items-center gap-8">
      <AppHeaderLocation/>

      <AppHeaderNavigation
          :popover-reference="headerTopRef"
      />
    </div>

    <div ref="headerInfoRef" class="app-header-top__info flex items-center gap-8">
      <AppHeaderContacts
          :popover-reference="headerInfoRef"
      />
      <AppHeaderSocials/>
    </div>
  </div>
</template>

<script setup lang="ts">
const headerTopRef = useTemplateRef<HTMLElement>('headerTopRef')
const headerInfoRef = useTemplateRef<HTMLElement>('headerInfoRef')
</script>