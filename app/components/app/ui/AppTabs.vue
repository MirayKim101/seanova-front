<template>
  <Tabs
      :default-value="resolvedDefaultValue"
      :orientation="orientation"
      :class="[
      'app-tabs',
      `app-tabs--${orientation}`,
      className,
    ]"
  >
    <TabsList
        :class="[
        'app-tabs__list',
        listClass,
      ]"
    >
      <TabsTrigger
          v-for="item in items"
          :key="getValue(item)"
          :value="getValue(item)"
          :class="[
          'app-tabs__trigger',
          triggerClass,
        ]"
      >
        <slot
            name="trigger"
            :item="item"
        />
      </TabsTrigger>
    </TabsList>

    <TabsContent
        v-for="item in items"
        :key="getValue(item)"
        :value="getValue(item)"
        :class="[
        'app-tabs__content',
        contentClass,
      ]"
    >
      <slot
          name="content"
          :item="item"
      />
    </TabsContent>
  </Tabs>
</template>

<script
    setup
    lang="ts"
    generic="T"
>
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '~/components/ui/tabs'

import type { AppTabsProps } from '~/types/components/app-tabs'

const {
  items,
  getValue,
  defaultValue,
  orientation = 'horizontal',
  class: className,
  listClass,
  triggerClass,
  contentClass,
} = defineProps<AppTabsProps<T>>()

const resolvedDefaultValue = computed(() => {
  return defaultValue ?? (
      items[0]
          ? getValue(items[0])
          : undefined
  )
})
</script>
