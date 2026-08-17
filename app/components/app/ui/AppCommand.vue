<template>
  <Command
      :class="[
      'app-command',
      className,
    ]"
  >
    <CommandSearchSync :search="search" />

    <CommandList
        :class="[
        'app-command__list',
        listClass,
      ]"
    >
      <slot name="before" />

      <CommandEmpty
          v-if="showEmpty"
          :class="[
          'app-command__empty',
          emptyClass,
        ]"
      >
        <slot name="empty">
          {{ emptyText }}
        </slot>
      </CommandEmpty>

      <CommandGroup
          v-for="group in groups"
          :key="group.id"
          :heading="undefined"
          :class="[
          'app-command__group',
          groupClass,
        ]"
      >
        <slot
            name="group-before"
            :group="group"
        />

        <CommandItem
            v-for="item in group.items"
            :key="getKey(item)"
            :value="getValue(item)"
            :class="[
            'app-command__item',
            itemClass,
          ]"
            @select="handleSelect(item)"
        >
          <slot
              name="item"
              :item="item"
              :group="group"
          >
            {{ getValue(item) }}
          </slot>
        </CommandItem>

        <slot
            name="group-after"
            :group="group"
        />
      </CommandGroup>

      <slot name="after" />
    </CommandList>
  </Command>
</template>

<script
    setup
    lang="ts"
    generic="T"
>
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  useCommand,
} from '~/components/ui/command'

import type {
  AppCommandEmits,
  AppCommandProps,
} from '~/types/components/app-command'

const {
  groups,
  getKey,
  getValue,
  search = '',
  emptyText = 'Ничего не найдено',
  showEmpty = true,
  class: className,
  listClass,
  emptyClass,
  groupClass,
  itemClass,
} = defineProps<AppCommandProps<T>>()

const emit = defineEmits<AppCommandEmits<T>>()

const CommandSearchSync = defineComponent({
  props: {
    search: {
      type: String,
      default: '',
    },
  },
  setup(props) {
    const { filterState } = useCommand()

    watch(
        () => props.search,
        (value) => {
          filterState.search = value.trim()
        },
        {
          immediate: true,
        },
    )

    return () => null
  },
})

const handleSelect = (item: T): void => {
  emit('select', item)
}
</script>
