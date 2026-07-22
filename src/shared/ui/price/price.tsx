// shared/ui/price/price.tsx
import { FC, useCallback } from 'react'
import clsx from 'clsx'
import { fromPriceToNumber } from 'shared/lib/price'
import { TPrice } from 'shared/types'

import './price.scss'

interface IPrice {
    children: TPrice | string | number
    className?: string
}

export const Price: FC<IPrice> = (props) => {
    const { children, className } = props

    const renderPrice = useCallback((): JSX.Element => {
        // Преобразуем в число
        const numberValue = fromPriceToNumber(children)

        // Форматируем с двумя знаками после запятой
        const formattedNumber = numberValue.toFixed(2)
        const [mainPart, restPart] = formattedNumber.split('.')

        // Проверяем, есть ли значащие копейки
        const hasCents = restPart !== '00'

        return (
            <p className={clsx('price', className)}>
                {mainPart}
                {hasCents && <sup>.{restPart}</sup>}
                <span className='price-currency'> ₽</span>
            </p>
        )
    }, [children, className])

    return renderPrice()
}
