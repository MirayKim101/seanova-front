<template>
  <component
      :is="modal.Root"
      v-model:open="isOpen"
  >
    <component
        v-if="$slots.trigger"
        :is="modal.Trigger"
        as-child
    >
      <slot name="trigger" />
    </component>

    <component
        :is="modal.Content"
        v-bind="contentProps"
        :class="[
          'app-dialog',
          `app-dialog--${variant}`,
          {
            'app-dialog--drawer': isDrawer,
          },
          className,
        ]"
    >
      <component
          v-if="$slots.title || $slots.description"
          :is="modal.Header"
          class="app-dialog__header"
      >
        <component
            v-if="$slots.title"
            :is="modal.Title"
            class="app-dialog__title"
        >
          <slot name="title" />
        </component>

        <component
            v-if="$slots.description"
            :is="modal.Description"
            class="app-dialog__description"
        >
          <slot name="description" />
        </component>
      </component>

      <div
          v-if="$slots.default"
          class="app-dialog__content"
      >
        <slot :close="close" />
      </div>

      <component
          v-if="$slots.footer"
          :is="modal.Footer"
          class="app-dialog__footer"
      >
        <slot
            name="footer"
            :close="close"
        />
      </component>

      <component
          v-if="showCloseButton"
          :is="modal.Close"
          as-child
      >
        <AppButton
            variant="plain"
            aria-label="Закрыть"
            class="app-dialog__close"
        >
          <IconCross />
        </AppButton>
      </component>
    </component>
  </component>
</template>

<script setup lang="ts">
import { useMediaQuery } from '@vueuse/core'

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '~/components/ui/dialog'

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '~/components/ui/drawer'

import type { AppDialogProps } from '~/types/components/app-dialog'

const {
  variant = 'default',
  responsive = true,
  showCloseButton = true,
  class: className,
} = defineProps<AppDialogProps>()

const isOpen = defineModel<boolean>('open', {
  default: false,
})

const isDesktop = useMediaQuery('(min-width: 769px)')

const isDrawer = computed(() => {
  return responsive && !isDesktop.value
})

const modal = computed(() => {
  if (isDrawer.value) {
    return {
      Root: Drawer,
      Trigger: DrawerTrigger,
      Content: DrawerContent,
      Header: DrawerHeader,
      Title: DrawerTitle,
      Description: DrawerDescription,
      Footer: DrawerFooter,
      Close: DrawerClose,
    }
  }

  return {
    Root: Dialog,
    Trigger: DialogTrigger,
    Content: DialogContent,
    Header: DialogHeader,
    Title: DialogTitle,
    Description: DialogDescription,
    Footer: DialogFooter,
    Close: DialogClose,
  }
})

const contentProps = computed(() => {
  if (isDrawer.value) {
    return {}
  }

  return {
    showCloseButton: false,
  }
})

const close = (): void => {
  isOpen.value = false
}
</script>