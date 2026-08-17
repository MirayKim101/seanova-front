import type { HTMLAttributes } from 'vue'

export type AppPopoverSide =
    | 'top'
    | 'right'
    | 'bottom'
    | 'left'

export type AppPopoverAlign =
    | 'start'
    | 'center'
    | 'end'

export type AppPopoverTriggerMode =
    | 'trigger'
    | 'anchor'

export interface AppPopoverProps {
    open?: boolean

    side?: AppPopoverSide
    align?: AppPopoverAlign

    sideOffset?: number
    alignOffset?: number

    reference?: HTMLElement | null

    triggerMode?: AppPopoverTriggerMode
    ignoreInteractOutsideSelector?: string
    contentClass?: HTMLAttributes['class']
}
