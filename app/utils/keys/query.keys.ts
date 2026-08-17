export const queryKeys = {
    product: {
        all: ['product'] as const,

        prices: (ids: number[]) => [
            'product',
            'prices',
            ...ids,
        ] as const,
    },
} as const