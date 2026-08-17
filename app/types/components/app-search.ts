import type { HTMLAttributes } from 'vue'

export type AppSearchSubmitPlacement =
    | 'inside'
    | 'outside'

export interface AppSearchProps {
    inputId?: string
    label?: string
    placeholder?: string

    submitText?: string
    showSubmit?: boolean
    submitPlacement?: AppSearchSubmitPlacement

    clearable?: boolean
    disabled?: boolean
    autocomplete?: string
    ariaLabel?: string

    class?: HTMLAttributes['class']
    controlClass?: HTMLAttributes['class']
    fieldClass?: HTMLAttributes['class']
    inputClass?: HTMLAttributes['class']
    leadingClass?: HTMLAttributes['class']
    clearClass?: HTMLAttributes['class']
    clearIconClass?: HTMLAttributes['class']
    submitClass?: HTMLAttributes['class']
}

export interface AppSearchEmits {
    submit: [value: string]
    clear: []
    focus: [event: FocusEvent]
    blur: [event: FocusEvent]
}
