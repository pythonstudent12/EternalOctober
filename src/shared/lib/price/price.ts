import { TPrice } from 'shared/types'

export const fromPriceToNumber = (price: TPrice | string | number): number => {
    if (typeof price === 'number') return price

    const priceStr = String(price)
    // Убираем любой символ валюты
    const cleanPrice = priceStr.replace(/[Р$]/g, '').trim()

    const number = parseFloat(cleanPrice)
    return Number.isNaN(number) ? 0 : number
}

export const fromNumberToPrice = (number: number): TPrice => {
    const rounded = Math.round(number * 100) / 100
    const [mainPart = 0, restPart = 0] = String(rounded).split('.')

    // Форматируем копейки
    const restPartPadded = restPart.toString().padEnd(2, '0')

    // Убираем .00 если копеек нет
    if (restPartPadded === '00') {
        return `Р${mainPart}` as TPrice
    }

    return `Р${mainPart}.${restPartPadded}` as TPrice
}
