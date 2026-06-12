import { configureStore } from '@reduxjs/toolkit'
import cropReducer from './features/crop/cropSlice'

export const makeStore = () => {
  return configureStore({
    reducer: cropReducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: false, // Canvas and Blobs are not serializable
      }),
  })
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
