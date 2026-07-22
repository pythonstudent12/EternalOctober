import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { selectCart } from 'entities/cart'
import {
    clearOrderInfo,
    selectOrderInfo,
    updateOrderInfo,
} from 'entities/orderData'
import { CardToPDF } from 'features/cardToPdf'
import { DeliveryModal } from 'features/deliveryModal/ui/deliveryModal'
import { useAppDispatch, useAppSelector } from 'shared/lib/store'
import { Button } from 'shared/ui/button'

import './orderForm.css'

interface ValidationErrors {
    delivery?: string
    firstName?: string
    lastName?: string
    phone?: string
    address?: string
    index?: string
    agreement?: string
}

// interface CommonDeliveryData {
//     firstName: string
//     lastName: string
//     phone: string
//     middleName?: string
// }

export const OrderForm = () => {
    const dispatch = useAppDispatch()
    const cart = useAppSelector(selectCart)
    const { delivery, deliveryDetails } = useAppSelector(selectOrderInfo)
    const [errors, setErrors] = useState<ValidationErrors>({})
    const [isAgreed, setIsAgreed] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [modalOpen, setModalOpen] = useState(false)
    const [currentDeliveryType, setCurrentDeliveryType] = useState<
        '' | 'courier' | 'post' | 'pickup'
    >('')

    // const handleDeliverySelect = (type: string) => {
    //     setCurrentDeliveryType(type)
    //     setModalOpen(true)
    // }

    const handleDeliveryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = e.target
        dispatch(updateOrderInfo({ delivery: value }))
        if (value === 'courier' || value === 'post' || value === 'pickup') {
            setCurrentDeliveryType(value)
        } else {
            setCurrentDeliveryType('')
        }
        setModalOpen(true)
        if (errors.delivery) setErrors((prev) => ({ ...prev, delivery: '' }))
    }

    const openEditModal = () => {
        if (delivery) {
            setCurrentDeliveryType(delivery)
            setModalOpen(true)
        }
    }

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsAgreed(e.target.checked)
        if (errors.agreement) setErrors((prev) => ({ ...prev, agreement: '' }))
    }

    const validate = () => {
        const newErrors: ValidationErrors = {}
        if (!delivery) newErrors.delivery = 'Выберите способ доставки'
        else {
            const details = deliveryDetails[delivery]
            if (!details) newErrors.delivery = 'Заполните данные доставки'
            else {
                // Общие поля
                if (!details.firstName) newErrors.firstName = 'Укажите имя'
                if (!details.lastName) newErrors.lastName = 'Укажите фамилию'
                if (!details.phone) newErrors.phone = 'Укажите номер телефона'
                // Специфические поля
                if (delivery === 'courier' && !details.address)
                    newErrors.address = 'Укажите адрес доставки'
                else if (delivery === 'post') {
                    if (!details.index)
                        newErrors.index = 'Укажите почтовый индекс'
                    if (!details.address) newErrors.address = 'Укажите адрес'
                } else if (delivery === 'pickup' && !details.index)
                    newErrors.index = 'Выберите пункт выдачи'
            }
        }
        if (!isAgreed)
            newErrors.agreement = 'Подтвердите согласие на обработку данных'
        setErrors(newErrors)
        // console.log('validate errors:', newErrors)
        // console.log('validate result:', Object.keys(newErrors).length === 0)
        return Object.keys(newErrors).length === 0
    }

    const sendOrderToEmail = async (e: React.FormEvent) => {
        e.preventDefault()

        console.log('Отправка POST запроса...')
        if (!validate()) return

        // TypeScript теперь знает, что delivery не пустой
        if (!delivery) return

        setIsLoading(true)
        try {
            const response = await fetch(
                'http://localhost/October/send-order.php',
                {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        delivery,
                        deliveryDetails: deliveryDetails[delivery],
                        cart: cart.map((item) => ({
                            title: item.title,
                            quantity: item.quantity,
                            price: item.price,
                        })),
                    }),
                }
            )
            const result = await response.json()
            if (result.status === 'success') {
                alert('Заказ успешно отправлен!')
                dispatch(clearOrderInfo())
                setIsAgreed(false)
                setErrors({})
            } else {
                alert(`Ошибка: ${result.message}`)
            }
        } catch (error) {
            console.error(error)
            alert('Ошибка соединения с сервером')
        } finally {
            setIsLoading(false)
        }
    }

    const handleCardToPDFClick = () => validate()

    const renderDeliverySummary = () => {
        if (!delivery) return null
        const details = deliveryDetails[delivery]
        if (!details)
            return <div className='delivery-summary'>Данные не заполнены</div>

        const fullName = `${details.lastName ?? ''} ${
            details.firstName ?? ''
        } ${details.middleName ?? ''}`.trim()

        let deliveryLabel = ''
        let deliveryInfo = null

        if (delivery === 'courier') {
            deliveryLabel = 'СДЭК'
            deliveryInfo = (
                <>
                    <div>
                        <strong>Пункт выдачи СДЭК:</strong>{' '}
                        {details.index ?? '—'}
                    </div>
                    <div>
                        <strong>Адрес:</strong> {details.address ?? '—'}
                    </div>
                </>
            )
        } else if (delivery === 'post') {
            deliveryLabel = 'Почта России'
            deliveryInfo = (
                <>
                    <div>
                        <strong>Индекс:</strong> {details.index ?? '—'}
                    </div>
                    <div>
                        <strong>Адрес:</strong> {details.address ?? '—'}
                    </div>
                </>
            )
        } else if (delivery === 'pickup') {
            deliveryLabel = 'Яндекс'
            deliveryInfo = (
                <>
                    <div>
                        <strong>Пункт выдачи Яндекс:</strong>{' '}
                        {details.index ?? '—'}
                    </div>
                    <div>
                        <strong>Адрес:</strong> {details.address ?? '—'}
                    </div>
                </>
            )
        }

        return (
            <div className='delivery-summary'>
                <div>
                    <strong>Получатель:</strong> {fullName}
                </div>
                <div>
                    <strong>Телефон:</strong> {details.phone}
                </div>
                <div>
                    <strong>Способ доставки:</strong> {deliveryLabel}
                </div>
                {deliveryInfo}
            </div>
        )
    }

    return (
        <form onSubmit={sendOrderToEmail} className='order-form'>
            <div className='form-group delivery-group'>
                <fieldset className='delivery-fieldset'>
                    <legend className='delivery-label'>Способ доставки:</legend>
                    <div className='delivery-options'>
                        <label className='delivery-option' htmlFor='courier'>
                            <input
                                type='radio'
                                name='delivery'
                                id='courier'
                                value='courier'
                                checked={delivery === 'courier'}
                                onChange={handleDeliveryChange}
                            />
                            СДЭК
                        </label>
                        <label className='delivery-option' htmlFor='post'>
                            <input
                                type='radio'
                                name='delivery'
                                id='post'
                                value='post'
                                checked={delivery === 'post'}
                                onChange={handleDeliveryChange}
                            />
                            Почта России
                        </label>
                        <label className='delivery-option' htmlFor='pickup'>
                            <input
                                type='radio'
                                name='delivery'
                                id='pickup'
                                value='pickup'
                                checked={delivery === 'pickup'}
                                onChange={handleDeliveryChange}
                            />
                            Пункт выдачи Яндекс
                        </label>
                    </div>
                </fieldset>
                {errors.delivery && (
                    <span className='error'>{errors.delivery}</span>
                )}
            </div>

            {renderDeliverySummary()}

            {delivery && (
                <Button theme='blue' onClick={openEditModal}>
                    Редактировать данные доставки
                </Button>
            )}

            <div className='form-group checkbox-group'>
                <label htmlFor='agreement-checkbox' className='checkbox-label'>
                    <input
                        type='checkbox'
                        id='agreement-checkbox'
                        name='agreement'
                        checked={isAgreed}
                        onChange={handleCheckboxChange}
                    />
                    <span>
                        Выбирая подтверждение, Вы даете согласие на обработку
                        персональных данных и соглашаетесь c{' '}
                        <Link
                            to='/privacy'
                            className='privacy-link'
                            target='_blank'>
                            политикой обработки персональных данных
                        </Link>
                    </span>
                </label>
                {errors.agreement && (
                    <span className='error'>{errors.agreement}</span>
                )}
            </div>

            <button type='submit' className='submit-btn' disabled={isLoading}>
                {isLoading ? 'Отправка...' : 'Отправить заказ'}
            </button>
            <CardToPDF onValidate={handleCardToPDFClick} />

            <DeliveryModal
                deliveryType={currentDeliveryType}
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
            />
        </form>
    )
}
