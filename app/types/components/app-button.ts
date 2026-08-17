export type AppButtonVariant =
    | 'primary'
    | 'primary-subtle'
    | 'primary-on-color'
    | 'secondary-subtle'
    | 'base-subtle'
    | 'on-color'
    | 'outline'
    | 'plain'

export interface AppButtonProps {
    to?: string
    variant?: AppButtonVariant
    disabled?: boolean
    type?: 'button' | 'submit' | 'reset'
    ariaLabel?: string
}