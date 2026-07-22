import { Link } from 'react-router-dom'
import {
    changeNumItemsInCart,
    ICartItem,
    removeItemFromCart,
    selectCart,
} from 'entities/cart'
import { fromNumberToPrice, fromPriceToNumber } from 'shared/lib/price'
import { useAppDispatch, useAppSelector } from 'shared/lib/store'
import { Breadcrumbs } from 'shared/ui/breadcrumbs'
import { Button } from 'shared/ui/button'
import { Price } from 'shared/ui/price'

import './cart.scss'

export const Cart = () => {
    const cart = useAppSelector<ICartItem[]>(selectCart)
    const dispatch = useAppDispatch()

    // Исправленный расчет totalCost с проверкой на NaN
    const totalCost = cart.reduce((sum: number, current: ICartItem) => {
        const price = fromPriceToNumber(current.price)
        const { quantity } = current

        // Проверяем, что price не NaN и не undefined
        const validPrice = Number.isNaN(price) ? 0 : price
        const validQuantity = Number.isNaN(quantity) ? 0 : quantity

        return sum + validPrice * validQuantity
    }, 0)

    // Округляем до 2 знаков
    // переделать под рубли!
    const formattedTotalCost = Math.round(totalCost * 100) / 100

    const increaseQuantity = (isbn13: string, quantity: number) => {
        dispatch(
            changeNumItemsInCart({
                isbn13,
                quantity: quantity + 1,
            })
        )
    }

    const decreaseQuantity = (isbn13: string, quantity: number) => {
        dispatch(
            changeNumItemsInCart({
                isbn13,
                quantity: quantity - 1,
            })
        )
    }

    const removeItem = (isbn13: string) => {
        dispatch(removeItemFromCart({ isbn13 }))
    }

    const renderContent = () => {
        return cart.map((item) => (
            <div key={item.isbn13} className='cart__item'>
                <div className='cart__col cart__col-main'>
                    <Link to={item.url} className='cart__col-link'>
                        <img
                            src={item.image}
                            className='cart__img'
                            alt='book cover'
                        />
                        <span className='cart__title'>{item.title}</span>
                    </Link>
                </div>

                <div className='cart__col cart__col-price'>
                    <div className='cart__label'>Price</div>
                    <Price className='cart__price'>{item.price}</Price>
                </div>

                <div className='cart__col cart__col-actions'>
                    <div className='cart__label'>Quantity</div>
                    <div className='cart__actions-wrapper'>
                        <div className='cart__quantity-controls'>
                            <button
                                type='button'
                                disabled={item.quantity === 1}
                                onClick={() =>
                                    decreaseQuantity(item.isbn13, item.quantity)
                                }
                                className='cart__button button_theme_change'>
                                -
                            </button>
                            <span className='cart__quantity'>
                                {item.quantity}
                            </span>
                            <button
                                type='button'
                                onClick={() =>
                                    increaseQuantity(item.isbn13, item.quantity)
                                }
                                className='cart__button button_theme_change'>
                                +
                            </button>
                        </div>
                        <button
                            type='button'
                            onClick={() => removeItem(item.isbn13)}
                            className='cart__button button_theme_remove'>
                            &#215;
                        </button>
                    </div>
                </div>
            </div>
        ))
    }

    return (
        <div className='cart _container'>
            <Breadcrumbs />

            {!cart.length && (
                <span className='cart__elm-empty'>
                    The cart is empty. Add books that interest you here.
                </span>
            )}

            {!!cart.length && (
                <>
                    <div className='cart__list'>
                        {/* Заголовки колонок */}
                        <div className='cart__header'>
                            <div className='cart__col-header'>Товар</div>
                            <div className='cart__col-header'>Цена</div>
                            <div className='cart__col-header'>Количество</div>
                        </div>

                        {/* Список товаров */}
                        {renderContent()}
                    </div>

                    {/* Футер с итогом и кнопкой */}
                    <div className='cart__footer'>
                        <div className='cart__order-button'>
                            <Link to='order'>
                                <Button className='cart-preview__button'>
                                    Сделать заказ
                                </Button>
                            </Link>
                        </div>

                        <div className='cart__total'>
                            <div className='cart__total-label'>Всего</div>
                            <div className='cart__total-price'>
                                <Price>
                                    {fromNumberToPrice(formattedTotalCost)}
                                </Price>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    )
}
