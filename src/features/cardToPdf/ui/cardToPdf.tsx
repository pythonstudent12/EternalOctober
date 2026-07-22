import React, { useState } from 'react'
import { selectCart } from 'entities/cart'
import { selectOrderInfo } from 'entities/orderData'
import { useAppSelector } from 'shared/lib/store'
import { Button } from 'shared/ui/button'
import * as XLSX from 'xlsx'

interface CardToPDFProps {
    onValidate?: () => boolean
}

export const CardToPDF: React.FC<CardToPDFProps> = ({ onValidate }) => {
    const cards = useAppSelector(selectCart)
    const order = useAppSelector(selectOrderInfo)
    const [isLoading, setIsLoading] = useState(false)

    const parsePrice = (price: string): number => {
        const numericPrice = parseFloat(price.replace(/[^0-9.-]/g, ''))
        return Number.isNaN(numericPrice) ? 0 : numericPrice
    }

    const getTotalSum = (): number => {
        return cards.reduce(
            (sum, card) => sum + parsePrice(card.price) * card.quantity,
            0
        )
    }

    const getFullName = (details: any) => {
        if (!details) return '—'
        const { lastName, firstName, middleName } = details
        const parts = [lastName, firstName, middleName].filter(Boolean)
        return parts.length ? parts.join(' ') : '—'
    }

    const getDeliveryLabel = (delivery: string) => {
        switch (delivery) {
            case 'courier':
                return 'СДЭК'
            case 'post':
                return 'Почта России'
            case 'pickup':
                return 'Яндекс'
            default:
                return '—'
        }
    }

    const getDeliveryDetails = (delivery: string, details: any) => {
        if (!details) return []

        if (delivery === 'courier') {
            return [
                ['Пункт выдачи СДЭК:', details.index || '—'],
                ['Адрес:', details.address || '—'],
            ]
        }

        if (delivery === 'post') {
            return [
                ['Индекс:', details.index || '—'],
                ['Адрес:', details.address || '—'],
            ]
        }

        if (delivery === 'pickup') {
            return [
                ['Пункт выдачи Яндекс:', details.index || '—'],
                ['Адрес:', details.address || '—'],
            ]
        }

        return []
    }

    const exportToExcel = () => {
        setIsLoading(true)
        if (!cards.length) {
            setIsLoading(false)
            return
        }

        const { delivery, deliveryDetails } = order
        if (!delivery) {
            setIsLoading(false)
            return
        }

        const details = deliveryDetails?.[delivery]
        const totalSum = getTotalSum()
        const formattedTotalSum = totalSum.toFixed(2)

        // ===== ЛИСТ С ТОВАРАМИ =====
        const cardsWorksheetData = [
            ['№', 'ISBN', 'Название', 'Цена', 'Кол-во', 'Сумма'],
            ...cards.map((card, index) => {
                const price = parsePrice(card.price)
                const itemTotal = price * card.quantity
                return [
                    index + 1,
                    card.isbn13,
                    card.title,
                    `${price.toFixed(2)} ₽`,
                    card.quantity,
                    `${itemTotal.toFixed(2)} ₽`,
                ]
            }),
            [],
            ['', '', '', '', 'ИТОГО:', `${formattedTotalSum} ₽`],
        ]

        // ===== ЛИСТ С ИНФОРМАЦИЕЙ О ЗАКАЗЕ (в том же формате) =====
        const orderWorksheetData = [
            ['ИНФОРМАЦИЯ О ЗАКАЗЕ'],
            [''],
            ['Получатель:', getFullName(details)],
            ['Телефон:', details?.phone || '—'],
            ['Способ доставки:', getDeliveryLabel(delivery)],
            ...getDeliveryDetails(delivery, details),
            [''],
            ['Дата:', new Date().toLocaleDateString()],
            ['Время:', new Date().toLocaleTimeString()],
            [''],
            ['Общая сумма заказа:', `${formattedTotalSum} ₽`],
            ['Количество позиций:', cards.length],
            [
                'Общее количество товаров:',
                cards.reduce((sum, card) => sum + card.quantity, 0),
            ],
        ]

        const workbook = XLSX.utils.book_new()

        const cardsWorksheet = XLSX.utils.aoa_to_sheet(cardsWorksheetData)
        XLSX.utils.book_append_sheet(workbook, cardsWorksheet, 'Заказ')

        const orderWorksheet = XLSX.utils.aoa_to_sheet(orderWorksheetData)
        XLSX.utils.book_append_sheet(workbook, orderWorksheet, 'Детали')

        cardsWorksheet['!cols'] = [
            { width: 5 },
            { width: 15 },
            { width: 35 },
            { width: 12 },
            { width: 8 },
            { width: 15 },
        ]

        XLSX.writeFile(
            workbook,
            `заказ_от_${new Date().toISOString().slice(0, 10)}.xlsx`
        )
        setIsLoading(false)
    }

    const handleClick = () => {
        if (onValidate && !onValidate()) return
        exportToExcel()
    }

    return (
        <Button
            theme='transparent-grey'
            onClick={handleClick}
            disabled={!cards.length || isLoading}>
            {isLoading ? 'Создание Excel...' : 'Экспорт в Excel'}
        </Button>
    )
}
