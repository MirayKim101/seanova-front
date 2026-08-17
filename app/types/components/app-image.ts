export type AppImageFit = 'cover' | 'contain'

export interface AppImageProps {
    src?: string | null
    alt: string
    fit?: AppImageFit
    loading?: 'lazy' | 'eager'
    fallbackClass?: string
}