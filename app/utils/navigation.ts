import type { NavigationItem } from '~/types/navigation/navigation'

import IconDealer from '~/components/icons/IconDealer.vue'
import IconMenu from '~/components/icons/IconMenu.vue'

export const navigation: NavigationItem[] = [
    {
        id: 'menu',
        type: 'menu',
        title: 'Меню',
        icon: IconMenu,
        visibility: 'compact',
    },
    {
        id: 'where-buy',
        type: 'link',
        title: 'Где купить',
        to: '/where-to-buy',
        visibility: 'nav',
    },
    {
        id: 'service-centers',
        type: 'link',
        title: 'Сервисные центры',
        to: '/service-centers',
        visibility: 'nav',
    },
    {
        id: 'about',
        type: 'link',
        title: 'О компании',
        to: '/about',
        visibility: 'desktop',
    },
    {
        id: 'contacts',
        type: 'link',
        title: 'Контакты',
        to: '/contacts',
        visibility: 'desktop',
    },
    {
        id: 'dealer',
        type: 'link',
        title: 'Стать дилером',
        to: '/dealers',
        icon: IconDealer,
        variant: 'accent',
        visibility: 'nav',
    },
]