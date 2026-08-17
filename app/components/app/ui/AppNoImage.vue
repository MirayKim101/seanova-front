<template>
  <div
      class="
      app-image
      relative
      overflow-hidden
    "
  >
    <NuxtImg
        v-if="src && !hasError"
        :src="src"
        :alt="alt"
        :loading="loading"
        :class="[
        'app-image__image block size-full',
        fit === 'contain' ? 'object-contain' : 'object-cover',
      ]"
        @error="handleError"
    />

    <div
        v-else
        class="
        app-image__fallback
        flex
        size-full
        items-center
        justify-center
      "
        role="img"
        :aria-label="alt"
    >
      <slot name="fallback">
        <IconImagePlaceholder
            :class="[
            'app-image__fallback-icon size-full',
            fallbackClass,
          ]"
        />
      </slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { AppImageProps } from '~/types/components/app-image'

const props = withDefaults(
    defineProps<AppImageProps>(),
    {
      src: null,
      fit: 'cover',
      loading: 'lazy',
      fallbackClass: undefined,
    },
)

const hasError = ref(false)

const handleError = (): void => {
  hasError.value = true
}

watch(
    () => props.src,
    () => {
      hasError.value = false
    },
)
</script>