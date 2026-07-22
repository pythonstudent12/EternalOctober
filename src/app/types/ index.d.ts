declare module '*.jpg'
declare module '*.png'

declare type RootState = ReturnType<typeof import('./store').getState>
declare type AppDispatch = typeof import('./store').store.dispatch
