import { createSelector } from '@reduxjs/toolkit'

import type { RootState } from '../../../app/store'

// Тип для допустимых способов доставки
export type DeliveryType = 'courier' | 'post' | 'pickup'

// Базовый селектор для получения всего состояния заказа
export const selectOrderState = (state: RootState) => state.orderData

// Селектор для получения способа доставки и деталей
export const selectOrderInfo = createSelector(
    selectOrderState,
    (orderData) => ({
        delivery: (orderData?.delivery ?? '') as DeliveryType | '',
        deliveryDetails: orderData?.deliveryDetails ?? {
            courier: { address: '', phone: '' },
            post: { index: '', address: '' },
            pickup: { index: '', address: '' }, // или point, в зависимости от вашей структуры
        },
    })
)

// Селектор только для деталей
export const selectDeliveryDetails = createSelector(
    selectOrderState,
    (orderData) => orderData?.deliveryDetails
)

// Селектор для получения конкретных деталей по типу доставки
export const selectDeliveryDetailsByType = (deliveryType: DeliveryType) =>
    createSelector(
        selectOrderState,
        (orderData) => orderData?.deliveryDetails?.[deliveryType]
    )
