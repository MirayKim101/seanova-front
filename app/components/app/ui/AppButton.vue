<template>
  <Button
      v-if="to"
      as-child
  >
    <NuxtLink
        :to="to"
        :aria-label="ariaLabel"
        :class="buttonClasses"
    >
      <span
          v-if="$slots.leading"
          class="app-button__leading"
      >
        <slot name="leading" />
      </span>

      <slot />

      <span
          v-if="$slots.trailing"
          class="app-button__trailing"
      >
        <slot name="trailing" />
      </span>

      <span
          v-if="$slots.badge"
          class="app-button__badge"
      >
        <slot name="badge" />
      </span>
    </NuxtLink>
  </Button>

  <Button
      v-else
      :type="type"
      :disabled="disabled"
      :aria-label="ariaLabel"
      :class="buttonClasses"
  >
    <span
        v-if="$slots.leading"
        class="app-button__leading"
    >
      <slot name="leading" />
    </span>

    <slot />

    <span
        v-if="$slots.trailing"
        class="app-button__trailing"
    >
      <slot name="trailing" />
    </span>

    <span
        v-if="$slots.badge"
        class="app-button__badge"
    >
      <slot name="badge" />
    </span>
  </Button>
</template>

<script setup lang="ts">
import { Button } from '~/components/ui/button'

import type { AppButtonProps } from '~/types/components/app-button'

const props = withDefaults(
    defineProps<AppButtonProps>(),
    {
      to: undefined,
      variant: 'primary',
      disabled: false,
      type: 'button',
      ariaLabel: undefined,
    },
)

const buttonClasses = computed(() => [
  'app-button',
  `app-button--${props.variant}`,
])
</script>