import React, { useEffect, useState } from 'react'
import { updateOrderInfo } from 'entities/orderData'
import { useAppDispatch, useAppSelector } from 'shared/lib/store'
import { Button } from 'shared/ui/button'
// Общие поля для всех типов доставки
interface CommonDeliveryData {
    firstName: string
    lastName: string
    middleName?: string // отчество – опционально
    phone: string
    email: string
}

interface CourierData extends CommonDeliveryData {
    index: string
    address: string
}

interface PostData extends CommonDeliveryData {
    index: string
    address: string
}

interface PickupData extends CommonDeliveryData {
    index: string
    address: string
}

type FormData = CourierData | PostData | PickupData

interface DeliveryModalProps {
    deliveryType: 'courier' | 'post' | 'pickup' | ''
    isOpen: boolean
    onClose: () => void
}

export const DeliveryModal: React.FC<DeliveryModalProps> = ({
    deliveryType,
    isOpen,
    onClose,
}) => {
    const dispatch = useAppDispatch()
    const deliveryDetails = useAppSelector(
        (state) => state.orderData.deliveryDetails
    )
    const [formData, setFormData] = useState<Partial<FormData>>({})
    const [errors, setErrors] = useState<Record<string, string>>({})

    useEffect(() => {
        if (deliveryType && deliveryDetails[deliveryType]) {
            setFormData(deliveryDetails[deliveryType])
        } else {
            setFormData({})
        }
        setErrors({})
    }, [deliveryType, deliveryDetails, isOpen])

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }))
        }
    }

    const handleSubmit = () => {
        const newErrors: Record<string, string> = {}
        const data = formData as CourierData & PostData & PickupData // универсальный доступ

        // Общие поля
        if (!data.firstName) newErrors.firstName = 'Укажите имя'
        if (!data.lastName) newErrors.lastName = 'Укажите фамилию'
        if (!data.phone) newErrors.phone = 'Укажите номер телефона'
        if (!data.email) {
            newErrors.email = 'Укажите email'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            newErrors.email = 'Введите корректный email'
        }

        if (deliveryType === 'courier') {
            if (!data.index) newErrors.index = 'Укажите пункт выдачи СДЭК'
            if (!data.address) newErrors.address = 'Укажите адрес доставки'
        } else if (deliveryType === 'post') {
            if (!data.index) newErrors.index = 'Укажите почтовый индекс'
            if (!data.address) newErrors.address = 'Укажите адрес'
        } else if (deliveryType === 'pickup') {
            if (!data.index) newErrors.index = 'Выберите пункт выдачи'
            if (!data.address) newErrors.address = 'Укажите адрес'
        }

        if (Object.keys(newErrors).length) {
            setErrors(newErrors)
            return
        }

        dispatch(
            updateOrderInfo({
                deliveryDetails: {
                    ...deliveryDetails,
                    [deliveryType]: formData,
                },
            })
        )
        onClose()
    }

    if (!isOpen || !deliveryType) return null

    const commonFields = (
        <>
            <div className='form-group'>
                <label className='delivery-label' htmlFor='firstName'>
                    <span>Имя</span>
                    <input
                        id='firstName'
                        name='firstName'
                        value={(formData as any).firstName || ''}
                        onChange={handleChange}
                        placeholder='Иван'
                    />
                </label>
                {errors.firstName && (
                    <span className='error'>{errors.firstName}</span>
                )}
            </div>
            <div className='form-group'>
                <label className='delivery-label' htmlFor='lastName'>
                    <span>Фамилия</span>
                    <input
                        id='lastName'
                        name='lastName'
                        value={(formData as any).lastName || ''}
                        onChange={handleChange}
                        placeholder='Иванов'
                    />
                </label>
                {errors.lastName && (
                    <span className='error'>{errors.lastName}</span>
                )}
            </div>
            <div className='form-group'>
                <label className='delivery-label' htmlFor='middleName'>
                    <span>Отчество (необязательно)</span>
                    <input
                        id='middleName'
                        name='middleName'
                        value={(formData as any).middleName || ''}
                        onChange={handleChange}
                        placeholder='Иванович'
                    />
                </label>
            </div>
            <div className='form-group'>
                <label className='delivery-label' htmlFor='phone'>
                    <span>Номер телефона</span>
                    <input
                        id='phone'
                        name='phone'
                        value={(formData as any).phone || ''}
                        onChange={handleChange}
                        placeholder='+7 123 456-78-90'
                    />
                </label>
                {errors.phone && <span className='error'>{errors.phone}</span>}
            </div>
            <div className='form-group'>
                <label className='delivery-label' htmlFor='email'>
                    <span>Электронная почта</span>
                    <input
                        id='email'
                        name='email'
                        value={(formData as any).email || ''}
                        onChange={handleChange}
                        placeholder='example@mail.ru'
                    />
                </label>
                {errors.email && <span className='error'>{errors.email}</span>}
            </div>
        </>
    )

    return (
        <div className='delivery-modal-overlay'>
            <div className='delivery-modal-content'>
                <h3>Данные для доставки</h3>
                {commonFields}
                {deliveryType === 'courier' && (
                    <>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='courierIndex'>
                                <span>Пункт выдачи СДЭК</span>
                                <input
                                    id='courierIndex'
                                    name='index'
                                    value={
                                        (formData as CourierData).index || ''
                                    }
                                    onChange={handleChange}
                                    placeholder='000'
                                />
                            </label>
                            {errors.index && (
                                <span className='error'>{errors.index}</span>
                            )}
                        </div>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='courierAddress'>
                                <span>Адрес (СДЭК)</span>
                                <input
                                    id='courierAddress'
                                    name='address'
                                    value={
                                        (formData as CourierData).address || ''
                                    }
                                    onChange={handleChange}
                                    placeholder='г. Петроград'
                                />
                            </label>
                            {errors.address && (
                                <span className='error'>{errors.address}</span>
                            )}
                        </div>
                    </>
                )}
                {deliveryType === 'post' && (
                    <>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='postIndex'>
                                <span>Почтовый индекс</span>
                                <input
                                    name='index'
                                    value={(formData as PostData).index || ''}
                                    onChange={handleChange}
                                    placeholder='123456'
                                />
                            </label>
                            {errors.index && (
                                <span className='error'>{errors.index}</span>
                            )}
                        </div>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='postAddress'>
                                <span>Адрес (Почта России)</span>
                                <input
                                    name='address'
                                    value={(formData as PostData).address || ''}
                                    onChange={handleChange}
                                    placeholder='г. Москва, ул. Примерная, д. 1'
                                />
                            </label>
                            {errors.address && (
                                <span className='error'>{errors.address}</span>
                            )}
                        </div>
                    </>
                )}
                {deliveryType === 'pickup' && (
                    <>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='pickupIndex'>
                                <span>Пункт выдачи Яндекс</span>
                                <input
                                    name='index'
                                    value={(formData as PickupData).index || ''}
                                    onChange={handleChange}
                                    placeholder='123456'
                                />
                            </label>
                            {errors.index && (
                                <span className='error'>{errors.index}</span>
                            )}
                        </div>
                        <div className='form-group'>
                            <label
                                className='delivery-label'
                                htmlFor='pickupAddress'>
                                <span>Адрес </span>
                                <input
                                    name='address'
                                    value={
                                        (formData as PickupData).address || ''
                                    }
                                    onChange={handleChange}
                                    placeholder='г. Нижний Новгород'
                                />
                            </label>
                            {errors.address && (
                                <span className='error'>{errors.address}</span>
                            )}
                        </div>
                    </>
                )}
            </div>
            <div
                style={{
                    display: 'flex',
                    gap: '12px',
                    marginTop: '30px',
                    justifyContent: 'flex-end',
                }}>
                <Button theme='blue' onClick={handleSubmit}>
                    Сохранить
                </Button>
                <Button theme='blue' onClick={onClose}>
                    Отмена
                </Button>
            </div>
        </div>
    )
}
