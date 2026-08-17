import type { HTMLAttributes } from 'vue'

export type AppDialogVariant =
    | 'default'
    | 'large'

export interface AppDialogProps {
    open?: boolean
    variant?: AppDialogVariant
    responsive?: boolean
    showCloseButton?: boolean
    class?: HTMLAttributes['class']
}