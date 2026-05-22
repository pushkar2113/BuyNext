import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/presentation/redux/authSlice';
import { homeSlice } from '../features/home/presentation/redux/homeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    home: homeSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
