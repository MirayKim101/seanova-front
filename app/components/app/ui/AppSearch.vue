<template>
  <form
      class="app-search relative"
      :class="[
      `app-search--submit-${submitPlacement}`,
      {
        'app-search--with-submit': showSubmit,
      },
      props.class,
    ]"
      role="search"
      @submit.prevent="handleSubmit"
  >
    <Field>
      <FieldLabel
          v-if="label"
          :for="inputId"
          class="app-search__label"
      >
        {{ label }}
      </FieldLabel>

      <div
          :class="[
          'app-search__control',
          controlClass,
        ]"
      >
        <div
            :class="[
            'app-search__field',
            fieldClass,
          ]"
        >
          <slot name="leading">
            <IconSearch
                :class="[
                'app-search__search-icon',
                leadingClass,
              ]"
            />
          </slot>

          <AppInput
              :id="inputId"
              v-model="model"
              type="search"
              :placeholder="placeholder"
              :disabled="disabled"
              :autocomplete="autocomplete"
              :aria-label="ariaLabel"
              :class="[
              'app-search__input',
              inputClass,
            ]"
              @focus="handleFocus"
              @blur="handleBlur"
          />

          <AppButton
              v-if="clearable && model"
              type="button"
              variant="plain"
              aria-label="Очистить поиск"
              :class="[
              'app-search__clear',
              clearClass,
            ]"
              @click="handleClear"
          >
            <slot name="clear-icon">
              <IconCross
                  :class="[
                  'app-search__clear-icon',
                  clearIconClass,
                ]"
              />
            </slot>
          </AppButton>
        </div>

        <AppButton
            v-if="showSubmit && submitPlacement === 'inside'"
            type="submit"
            :class="[
            'app-search__submit',
            submitClass,
          ]"
        >
          <slot name="submit">
            {{ submitText }}
          </slot>
        </AppButton>
      </div>

      <AppButton
          v-if="showSubmit && submitPlacement === 'outside'"
          type="submit"
          :class="[
          'app-search__submit app-search__submit--outside',
          submitClass,
        ]"
      >
        <slot name="submit">
          {{ submitText }}
        </slot>
      </AppButton>
    </Field>
  </form>
</template>

<script setup lang="ts">
import {
  Field,
  FieldLabel,
} from '~/components/ui/field'

import type {
  AppSearchEmits,
  AppSearchProps,
} from '~/types/components/app-search'

const props = withDefaults(
    defineProps<AppSearchProps>(),
    {
      inputId: 'app-search',
      label: undefined,
      placeholder: 'Поиск...',
      submitText: 'Найти',
      showSubmit: false,
      submitPlacement: 'inside',
      clearable: true,
      disabled: false,
      autocomplete: 'off',
      ariaLabel: 'Поиск',
      class: undefined,
      controlClass: undefined,
      fieldClass: undefined,
      inputClass: undefined,
      leadingClass: undefined,
      clearClass: undefined,
      clearIconClass: undefined,
      submitClass: undefined,
    },
)

const emit = defineEmits<AppSearchEmits>()

const model = defineModel<string>({
  default: '',
})

const handleSubmit = () => {
  emit('submit', model.value)
}

const handleClear = () => {
  model.value = ''
  emit('clear')
}

const handleFocus = (event: FocusEvent) => {
  emit('focus', event)
}

const handleBlur = (event: FocusEvent) => {
  emit('blur', event)
}
</script>
