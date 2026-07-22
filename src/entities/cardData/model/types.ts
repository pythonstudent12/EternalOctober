export interface TarotCard {
    id: number
    symbol: string
    title: string
    number: string
    content: string
    backTitle: string
    backText: string
    foundLocation: string
    imageUrl?: string
    imageUrls?: string[]
    price?: string
    url?: string
}
