<template>
  <Input
      :id="id"
      v-model="model"
      :type="type"
      :placeholder="placeholder"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :autocomplete="autocomplete"
      :name="name"
      :aria-label="ariaLabel"
      :class="[
      'app-input',
      props.class,
    ]"
      @focus="handleFocus"
      @blur="handleBlur"
  />
</template>

<script setup lang="ts">
import { Input } from '~/components/ui/input'

import type {
  AppInputEmits,
  AppInputProps,
} from '~/types/components/app-input'

const props = withDefaults(
    defineProps<AppInputProps>(),
    {
      id: undefined,
      type: 'text',
      placeholder: undefined,
      disabled: false,
      readonly: false,
      required: false,
      autocomplete: undefined,
      name: undefined,
      ariaLabel: undefined,
      class: undefined,
    },
)

const emit = defineEmits<AppInputEmits>()

const model = defineModel<string>({
  default: '',
})

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}
</script>