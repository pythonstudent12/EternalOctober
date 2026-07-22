import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { IOrderItem } from './types'

const initialState: IOrderItem = {
    delivery: '',
    deliveryDetails: {
        courier: {
            firstName: '',
            lastName: '',
            middleName: '', // если опционально, можно оставить пустым
            phone: '',
            index: '',
            address: '',
        },
        post: {
            firstName: '',
            lastName: '',
            middleName: '', // если опционально, можно оставить пустым
            phone: '',
            index: '',
            address: '',
        },
        pickup: {
            firstName: '',
            lastName: '',
            middleName: '', // если опционально, можно оставить пустым
            phone: '',
            index: '',
            address: '',
        },
    },
}

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        updateOrderInfo: (
            state,
            action: PayloadAction<Partial<IOrderItem>>
        ) => ({
            ...state,
            ...action.payload,
        }),
        clearOrderInfo: () => initialState,
    },
})

export const { updateOrderInfo, clearOrderInfo } = orderSlice.actions
export default orderSlice.reducer
