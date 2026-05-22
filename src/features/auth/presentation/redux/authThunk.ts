import { createAsyncThunk } from '@reduxjs/toolkit';
import {
  getToken,
  getUser,
  isOnboardingDone,
  saveToken,
  saveUser,
} from '../../../../core/storage/authStorage';
import { loginApi } from '../../data/api/authApi';

export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (
    { username, password }: { username: string; password: string },
    { rejectWithValue },
  ) => {
    try {
      const data = await loginApi(username, password);
      console.log('Login successful:', data);

      // depending on your API shape
      await saveToken(data.accessToken);
      await saveUser(data);

      return data;
    } catch (error: any) {
      console.log(
        'Full error:',
        error.response.data.message || error || 'Unknown error',
      );
      return rejectWithValue(error.response.data.message || 'Login failed');
    }
  },
);

export const initializeApp = createAsyncThunk(
  'auth/initializeApp',
  async (_, { rejectWithValue }) => {
    try {
      const token = await getToken();
      const user = await getUser();
      const onboardingDone = await isOnboardingDone();

      return {
        token,
        user,
        onboardingDone,
      };
    } catch (e) {
      return rejectWithValue(null);
    }
  },
);
