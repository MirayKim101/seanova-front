import type {
    CSSProperties,
    HTMLAttributes,
} from 'vue'

export type AppSheetSide =
    | 'top'
    | 'right'
    | 'bottom'
    | 'left'

export interface AppSheetProps {
    side?: AppSheetSide
    contentClass?: HTMLAttributes['class']
    contentStyle?: CSSProperties
}