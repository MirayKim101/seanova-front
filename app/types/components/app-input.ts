import type { HTMLAttributes } from 'vue'

export type AppInputType =
    | 'text'
    | 'email'
    | 'password'
    | 'search'
    | 'tel'
    | 'url'
    | 'number'

export interface AppInputProps {
    id?: string
    type?: AppInputType
    placeholder?: string
    disabled?: boolean
    readonly?: boolean
    required?: boolean
    autocomplete?: string
    name?: string
    ariaLabel?: string
    class?: HTMLAttributes['class']
}

export interface AppInputEmits {
    focus: [event: FocusEvent]
    blur: [event: FocusEvent]
}