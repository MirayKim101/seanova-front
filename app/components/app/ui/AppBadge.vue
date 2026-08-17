<template>
  <Badge
      :class="[
      'app-badge',
      `app-badge--${variant}`,
    ]"
  >
    <slot />
  </Badge>
</template>

<script setup lang="ts">
import { Badge } from '~/components/ui/badge'

import type { AppBadgeProps } from '~/types/components/app-badge'

const {
  variant = 'primary',
} = defineProps<AppBadgeProps>()
</script>