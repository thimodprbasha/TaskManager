import { configureStore } from '@reduxjs/toolkit'

/**
 * Redux store configuration
 * Add reducers as they are created
 */
export const store = configureStore({
	reducer: {
		// Add reducers here as they are created
		// auth: authReducer,
		// notes: notesReducer,
	},
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
