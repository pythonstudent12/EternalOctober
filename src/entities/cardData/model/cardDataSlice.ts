import { createSlice, PayloadAction } from '@reduxjs/toolkit'

import { TarotCard } from './types' // Импортируйте тип TarotCard из вашего компонента

interface SelectedTarotCardState {
    selectedCard: TarotCard | null
    isCardSelected: boolean
}

const initialState: SelectedTarotCardState = {
    selectedCard: null,
    isCardSelected: false,
}

export const selectedTarotCardSlice = createSlice({
    name: 'selectedTarotCard',
    initialState,
    reducers: {
        setSelectedCard: (state, action: PayloadAction<TarotCard>) => {
            state.selectedCard = action.payload
            state.isCardSelected = true
        },
        clearSelectedCard: (state) => {
            state.selectedCard = null
            state.isCardSelected = false
        },
    },
})

// Именованные экспорты всех действий
export const { setSelectedCard, clearSelectedCard } =
    selectedTarotCardSlice.actions

// Именованный экспорт редюсера
export const selectedTarotCardReducer = selectedTarotCardSlice.reducer

// Тип состояния
// export type SelectedTarotCardState = ReturnType<typeof selectedTarotCardSlice .getInitialState>;
