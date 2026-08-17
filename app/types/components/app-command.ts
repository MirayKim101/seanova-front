import type { HTMLAttributes } from 'vue'

export interface AppCommandGroup<T> {
    id: string
    heading?: string
    items: T[]
}

export interface AppCommandProps<T> {
    groups: AppCommandGroup<T>[]
    getKey: (item: T) => string | number
    getValue: (item: T) => string

    search?: string
    emptyText?: string
    showEmpty?: boolean

    class?: HTMLAttributes['class']
    listClass?: HTMLAttributes['class']
    emptyClass?: HTMLAttributes['class']
    groupClass?: HTMLAttributes['class']
    itemClass?: HTMLAttributes['class']
}

export interface AppCommandEmits<T> {
    select: [item: T]
}
