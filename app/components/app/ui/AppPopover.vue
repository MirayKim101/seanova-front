<template>
  <Popover v-model:open="open">
    <PopoverTrigger
        v-if="triggerMode === 'trigger'"
        as-child
    >
      <slot name="trigger" />
    </PopoverTrigger>

    <PopoverAnchor
        v-else
        as-child
    >
      <slot name="trigger" />
    </PopoverAnchor>

    <PopoverContent
        :side="side"
        :align="align"
        :side-offset="sideOffset"
        :align-offset="alignOffset"
        :reference="reference ?? undefined"
        :class="[
        'app-popover',
        contentClass,
      ]"
        @interact-outside="handleInteractOutside"
    >
      <slot />
    </PopoverContent>
  </Popover>
</template>

<script setup lang="ts">
import {
  Popover,
  PopoverAnchor,
  PopoverContent,
  PopoverTrigger,
} from '~/components/ui/popover'

import type { AppPopoverProps } from '~/types/components/app-popover'

const {
  side = 'bottom',
  align = 'center',
  sideOffset = 8,
  alignOffset = 0,
  reference,
  triggerMode = 'trigger',
  ignoreInteractOutsideSelector,
  contentClass,
} = defineProps<AppPopoverProps>()

const open = defineModel<boolean>('open', {
  default: false,
})

interface InteractOutsideEvent extends CustomEvent<{
  originalEvent: Event
}> {}

const handleInteractOutside = (
    event: InteractOutsideEvent,
): void => {
  if (!ignoreInteractOutsideSelector) {
    return
  }

  const target = event.detail.originalEvent.target

  if (
      target instanceof Element
      && target.closest(ignoreInteractOutsideSelector)
  ) {
    event.preventDefault()
  }
}
</script>
