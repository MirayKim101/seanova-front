import type { HTMLAttributes } from 'vue'

export type AppTabsOrientation =
    | 'horizontal'
    | 'vertical'

export interface AppTabsProps<T> {
    items: T[]
    getValue: (item: T) => string

    defaultValue?: string
    orientation?: AppTabsOrientation

    class?: HTMLAttributes['class']
    listClass?: HTMLAttributes['class']
    triggerClass?: HTMLAttributes['class']
    contentClass?: HTMLAttributes['class']
}