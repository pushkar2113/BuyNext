import { createSlice } from '@reduxjs/toolkit';
import { initializeApp, loginUser } from './authThunk';

type AuthState = {
  loading: boolean;
  user: null;
  error: string | null;
  isInitialized: boolean;
  isOnboardingDone: boolean;
};

const initialState: AuthState = {
  loading: false,
  user: null,
  error: null,
  isInitialized: false,
  isOnboardingDone: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setOnboardingCompleted: state => {
      console.log('Setting onboarding as completed in state');
      state.isOnboardingDone = true;
      console.log(
        'Setting onboarding as completed in state',
        state.isOnboardingDone,
      );
    },
  },
  extraReducers: builder => {
    // Login cases
    builder.addCase(loginUser.pending, state => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.loading = false;
      state.user = action.payload;
    });
    builder.addCase(loginUser.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload as string;
    });

    // Auto-login cases
    builder.addCase(initializeApp.pending, state => {
      state.loading = true;
    });
    builder.addCase(initializeApp.fulfilled, (state, action) => {
      state.user = action.payload?.user || null;
      state.isOnboardingDone = action.payload?.onboardingDone || false;
      state.isInitialized = true;
    });
    builder.addCase(initializeApp.rejected, (state, action) => {
      state.loading = false;
      state.user = null;
    });
  },
});

export const { setOnboardingCompleted } = authSlice.actions;
export default authSlice.reducer;
