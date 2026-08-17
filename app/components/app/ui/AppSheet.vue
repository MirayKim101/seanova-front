<template>
  <Sheet v-model:open="open">
    <SheetTrigger
        v-if="$slots.trigger"
        as-child
    >
      <slot name="trigger" />
    </SheetTrigger>

    <SheetContent
        :side="side"
        :style="contentStyle"
        :class="[
        'app-sheet',
        contentClass,
      ]"
    >
      <SheetClose
          class="app-sheet__close"
          aria-label="Закрыть"
      >
        <IconCross class="app-sheet__close-icon" />
      </SheetClose>

      <slot />
    </SheetContent>
  </Sheet>
</template>

<script setup lang="ts">
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from '~/components/ui/sheet'

import IconCross from '~/components/icons/IconCross.vue'

import type { AppSheetProps } from '~/types/components/app-sheet'

const {
  side = 'left',
  contentClass,
  contentStyle,
} = defineProps<AppSheetProps>()

const open = defineModel<boolean>('open', {
  default: false,
})
</script>