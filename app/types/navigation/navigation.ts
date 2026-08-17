import type { Component } from 'vue'

export type NavigationVisibility =
    | 'always'
    | 'desktop'
    | 'nav'
    | 'compact'

interface NavigationItemBase {
    id: string
    title: string
    icon?: Component
    visibility?: NavigationVisibility
}

export interface NavigationLinkItem extends NavigationItemBase {
    type: 'link'
    to: string
    variant?: 'default' | 'accent'
}

export interface NavigationMenuItem extends NavigationItemBase {
    type: 'menu'
}

export type NavigationItem =
    | NavigationLinkItem
    | NavigationMenuItem