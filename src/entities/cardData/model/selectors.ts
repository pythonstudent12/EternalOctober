// import { createSelector } from '@reduxjs/toolkit'

// import { IBookListState } from './types'

export const selectSelectedCard = (state: RootState) =>
    state.selectedTarotCard.selectedCard
export const selectIsCardSelected = (state: RootState) =>
    state.selectedTarotCard.isCardSelected
